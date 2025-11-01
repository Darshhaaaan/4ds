'use client'
import { useState, useEffect } from 'react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import axios from 'axios'

export default function Forums() {
  const [posts, setPosts] = useState([])
  const [showCreatePost, setShowCreatePost] = useState(false)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [tag, setTag] = useState('general')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadPosts()
  }, [])

  const loadPosts = async () => {
    try {
      const response = await axios.get('http://localhost:5000/posts')
      setPosts(response.data.posts || [])
    } catch (error) {
      console.error('Error loading posts:', error)
    }
  }

  const createPost = async (e) => {
    e.preventDefault()
    const token = localStorage.getItem('token')
    if (!token) {
      window.location.href = '/login'
      return
    }

    setLoading(true)
    try {
      await axios.post(
        'http://localhost:5000/posts',
        { title, content, tag },
        { headers: { Authorization: `Bearer ${token}` } }
      )

      setTitle('')
      setContent('')
      setTag('general')
      setShowCreatePost(false)
      loadPosts()
    } catch (error) {
      console.error('Error creating post:', error)
      alert('Failed to create post')
    } finally {
      setLoading(false)
    }
  }

  const likePost = async (postId) => {
    const token = localStorage.getItem('token')
    if (!token) {
      window.location.href = '/login'
      return
    }

    try {
      await axios.put(
        `http://localhost:5000/posts/${postId}/like`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      )
      loadPosts()
    } catch (error) {
      console.error('Error liking post:', error)
    }
  }

  return (
    <>
      <Navbar />
      <div className="container" style={{minHeight: '80vh', paddingTop: '2rem', paddingBottom: '2rem'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem'}}>
          <h1 className="section-title" style={{marginBottom: 0}}>Community Forums</h1>
          <button 
            className="btn-primary"
            onClick={() => setShowCreatePost(!showCreatePost)}
          >
            {showCreatePost ? 'Cancel' : 'Create Post'}
          </button>
        </div>

        {showCreatePost && (
          <div className="form-container" style={{marginBottom: '2rem'}}>
            <h3 style={{marginBottom: '1rem'}}>Create New Post</h3>
            <form onSubmit={createPost}>
              <div className="form-group">
                <label>Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Content</label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows="5"
                  required
                />
              </div>

              <div className="form-group">
                <label>Tag</label>
                <select 
                  value={tag} 
                  onChange={(e) => setTag(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.8rem',
                    border: '2px solid var(--color-medium)',
                    borderRadius: '5px',
                    fontSize: '1rem'
                  }}
                >
                  <option value="general">General</option>
                  <option value="question">Question</option>
                  <option value="info">Info</option>
                  <option value="news">News</option>
                  <option value="solution">Solution</option>
                </select>
              </div>

              <button type="submit" className="btn-primary" style={{width: '100%'}} disabled={loading}>
                {loading ? 'Creating...' : 'Post'}
              </button>
            </form>
          </div>
        )}

        <div>
          {posts.length === 0 ? (
            <p style={{textAlign: 'center', fontSize: '1.2rem', color: '#888'}}>
              No posts yet. Be the first to create one!
            </p>
          ) : (
            posts.map(post => (
              <div key={post._id} className="post-card">
                <div className="post-header">
                  <span className="post-author">{post.authorId?.username || 'Anonymous'}</span>
                  <span className="post-tag">{post.tag}</span>
                </div>
                <h3 className="post-title">{post.title}</h3>
                <p className="post-content">{post.content}</p>
                {post.aiVerification?.verified && (
                  <div style={{
                    backgroundColor: 'var(--color-light)',
                    padding: '0.8rem',
                    borderRadius: '5px',
                    marginBottom: '1rem',
                    fontSize: '0.9rem'
                  }}>
                    <strong>AI Verification:</strong> {post.aiVerification.result}
                  </div>
                )}
                <div className="post-actions">
                  <button onClick={() => likePost(post._id)}>
                    ❤️ {post.likes?.length || 0}
                  </button>
                  <button onClick={() => window.location.href = `/posts/${post._id}`}>
                    💬 View comments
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