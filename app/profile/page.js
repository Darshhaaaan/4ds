'use client'
import { useState, useEffect } from 'react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import axios from 'axios'

export default function Profile() {
  const [user, setUser] = useState(null)
  const [userPosts, setUserPosts] = useState([])
  const [userComments, setUserComments] = useState([])

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      window.location.href = '/login'
      return
    }

    const userData = localStorage.getItem('user')
    if (userData) {
      setUser(JSON.parse(userData))
    }

    loadUserContent()
  }, [])

  const loadUserContent = async () => {
    try {
      const token = localStorage.getItem('token')
      const userData = JSON.parse(localStorage.getItem('user'))

      const postsResponse = await axios.get('http://localhost:5000/posts')
      const allPosts = postsResponse.data.posts || []
      const myPosts = allPosts.filter(post => post.authorId?._id === userData.id)
      setUserPosts(myPosts)

    } catch (error) {
      console.error('Error loading user content:', error)
    }
  }

  const deletePost = async (postId) => {
    if (!confirm('Are you sure you want to delete this post?')) return

    try {
      const token = localStorage.getItem('token')
      await axios.delete(`http://localhost:5000/posts/${postId}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      loadUserContent()
    } catch (error) {
      console.error('Error deleting post:', error)
      alert('Failed to delete post')
    }
  }

  if (!user) {
    return <div>Loading...</div>
  }

  return (
    <>
      <Navbar />
      <div className="container" style={{minHeight: '80vh', paddingTop: '2rem', paddingBottom: '2rem'}}>
        <div className="form-container" style={{marginBottom: '3rem'}}>
          <h2 style={{textAlign: 'center', marginBottom: '1rem'}}>Your Profile</h2>
          <div style={{textAlign: 'center'}}>
            <p style={{fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-darkest)'}}>
              {user.username}
            </p>
            <p style={{color: '#666', marginTop: '0.5rem'}}>{user.email}</p>
          </div>
        </div>

        <h3 className="section-title">Your Posts ({userPosts.length})</h3>
        <div>
          {userPosts.length === 0 ? (
            <p style={{textAlign: 'center', color: '#888'}}>You haven't created any posts yet.</p>
          ) : (
            userPosts.map(post => (
              <div key={post._id} className="post-card">
                <div className="post-header">
                  <span className="post-author">{post.authorId?.username}</span>
                  <span className="post-tag">{post.tag}</span>
                </div>
                <h3 className="post-title">{post.title}</h3>
                <p className="post-content">{post.content}</p>
                <div className="post-actions">
                  <button>❤️ {post.likes?.length || 0}</button>
                  <button onClick={() => deletePost(post._id)} style={{backgroundColor: '#ffcdd2'}}>
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      <Footer />
    </>
  )
}