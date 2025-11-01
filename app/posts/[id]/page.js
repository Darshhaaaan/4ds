'use client'
import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Navbar from '../../../components/Navbar'
import Footer from '../../../components/Footer'
import ReactMarkdown from 'react-markdown'
import axios from 'axios'

export default function PostDetail() {
  const params = useParams()
  const postId = params.id
  const [post, setPost] = useState(null)
  const [comments, setComments] = useState([])
  const [newComment, setNewComment] = useState('')
  const [commentTag, setCommentTag] = useState('general')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    loadPostAndComments()
  }, [postId])

  const loadPostAndComments = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`http://localhost:5000/posts/${postId}`)
      setPost(response.data.post)
      setComments(response.data.comments || [])
    } catch (error) {
      console.error('Error loading post:', error)
      alert('Post not found')
    } finally {
      setLoading(false)
    }
  }

  const addComment = async (e) => {
    e.preventDefault()
    const token = localStorage.getItem('token')
    if (!token) {
      window.location.href = '/login'
      return
    }

    if (!newComment.trim()) return

    setSubmitting(true)
    try {
      await axios.post(
        `http://localhost:5000/posts/${postId}/comments`,
        {
          content: newComment,
          tag: commentTag
        },
        { headers: { Authorization: `Bearer ${token}` } }
      )

      setNewComment('')
      setCommentTag('general')
      loadPostAndComments()
    } catch (error) {
      console.error('Error adding comment:', error)
      alert('Failed to add comment')
    } finally {
      setSubmitting(false)
    }
  }

  const likeComment = async (commentId) => {
    const token = localStorage.getItem('token')
    if (!token) {
      window.location.href = '/login'
      return
    }

    try {
      await axios.put(
        `http://localhost:5000/comments/${commentId}/like`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      )
      loadPostAndComments()
    } catch (error) {
      console.error('Error liking comment:', error)
    }
  }

  const deleteComment = async (commentId) => {
    if (!confirm('Delete this comment?')) return

    const token = localStorage.getItem('token')
    if (!token) {
      window.location.href = '/login'
      return
    }

    try {
      await axios.delete(
        `http://localhost:5000/comments/${commentId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      )
      loadPostAndComments()
    } catch (error) {
      console.error('Error deleting comment:', error)
      alert('Failed to delete comment')
    }
  }

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="container" style={{ minHeight: '80vh', paddingTop: '2rem', textAlign: 'center' }}>
          <p>Loading post...</p>
        </div>
        <Footer />
      </>
    )
  }

  if (!post) {
    return (
      <>
        <Navbar />
        <div className="container" style={{ minHeight: '80vh', paddingTop: '2rem', textAlign: 'center' }}>
          <p>Post not found</p>
        </div>
        <Footer />
      </>
    )
  }

  const userData = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null

  return (
    <>
      <Navbar />
      <div className="container" style={{ minHeight: '80vh', paddingTop: '2rem', paddingBottom: '2rem' }}>
        <button
          onClick={() => window.history.back()}
          style={{
            marginBottom: '2rem',
            padding: '0.5rem 1rem',
            backgroundColor: 'var(--color-light)',
            color: 'var(--text-dark)',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          ← Back to Forums
        </button>

        <div className="post-card">
          <div className="post-header">
            <span className="post-author">{post.authorId?.username || 'Anonymous'}</span>
            <span className="post-tag">{post.tag}</span>
          </div>
          <h1 className="post-title">{post.title}</h1>
          <div className="post-content">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>

          {post.aiVerification?.verified && (
            <div style={{
              backgroundColor: 'var(--color-light)',
              padding: '1rem',
              borderRadius: '5px',
              marginBottom: '1rem'
            }}>
              <strong>✓ AI Verification:</strong> <ReactMarkdown>{post.aiVerification.result}</ReactMarkdown>
            </div>
          )}

          <div className="post-actions">
            <button>❤️ {post.likes?.length || 0}</button>
          </div>
        </div>

        <h2 className="section-title" style={{ marginTop: '3rem' }}>
          Comments ({comments.length})
        </h2>

        <div className="form-container" style={{ marginBottom: '2rem' }}>
          <h3 style={{ marginBottom: '1rem' }}>Add a Comment</h3>
          <form onSubmit={addComment}>
            <div className="form-group">
              <label>Comment</label>
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                rows="4"
                required
              />
            </div>

            <div className="form-group">
              <label>Tag</label>
              <select
                value={commentTag}
                onChange={(e) => setCommentTag(e.target.value)}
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
                <option value="solution">Solution</option>
              </select>
            </div>

            <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={submitting}>
              {submitting ? 'Posting...' : 'Post Comment'}
            </button>
          </form>
        </div>

        <div>
          {comments.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#888' }}>No comments yet. Be the first to comment!</p>
          ) : (
            comments.map(comment => (
              <div key={comment._id} className="post-card" style={{ marginBottom: '1rem' }}>
                <div className="post-header">
                  <span className="post-author">{comment.authorId?.username || 'Anonymous'}</span>
                  <span className="post-tag">{comment.tag}</span>
                </div>
                <div className="post-content">
                  <ReactMarkdown>{comment.content}</ReactMarkdown>
                </div>

                {comment.aiVerification?.verified && (
                  <div style={{
                    backgroundColor: 'var(--color-light)',
                    padding: '0.8rem',
                    borderRadius: '5px',
                    marginBottom: '1rem',
                    fontSize: '0.9rem'
                  }}>
                    <strong>✓ AI Verified:</strong> {comment.aiVerification.result}
                  </div>
                )}

                <div className="post-actions">
                  <button onClick={() => likeComment(comment._id)}>
                    ❤️ {comment.likes?.length || 0}
                  </button>
                  {userData && userData.id === comment.authorId?._id && (
                    <button
                      onClick={() => deleteComment(comment._id)}
                      style={{ backgroundColor: '#ffcdd2' }}
                    >
                      🗑️ Delete
                    </button>
                  )}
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
