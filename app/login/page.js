'use client'
import { useState } from 'react'
import Link from 'next/link'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import axios from 'axios'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    try {
      const response = await axios.post('http://localhost:5000/auth/login', {
        email,
        password
      })

      localStorage.setItem('token', response.data.token)
      localStorage.setItem('user', JSON.stringify(response.data.user))
      window.location.href = '/'
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed')
    }
  }

  return (
    <>
      <Navbar />
      <div className="container" style={{minHeight: '80vh', paddingTop: '2rem'}}>
        <div className="form-container">
          <h2 style={{textAlign: 'center', marginBottom: '2rem'}}>Login to HerSpace</h2>

          {error && (
            <div style={{
              backgroundColor: '#ffebee',
              color: '#c62828',
              padding: '1rem',
              borderRadius: '5px',
              marginBottom: '1rem'
            }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn-primary" style={{width: '100%'}}>
              Login
            </button>
          </form>

          <p style={{textAlign: 'center', marginTop: '1.5rem'}}>
            Don't have an account? <Link href="/register" style={{color: 'var(--color-dark)', fontWeight: 'bold'}}>Register here</Link>
          </p>
        </div>
      </div>
      <Footer />
    </>
  )
}