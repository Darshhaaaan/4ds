'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem('token')
    setIsLoggedIn(!!token)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    setIsLoggedIn(false)
    window.location.href = '/'
  }

  return (
    <nav className="navbar">
      <div className="container navbar-content">
        <Link href="/" className="navbar-logo">
          💜 HerSpace
        </Link>
        
        <button 
          className="navbar-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          ☰
        </button>

        <ul className={`navbar-links ${isMenuOpen ? 'active' : ''}`}>
          <li>
            <Link href="/" className={pathname === '/' ? 'active' : ''}>
              Home
            </Link>
          </li>
          <li>
            <Link href="/ai" className={pathname === '/ai' ? 'active' : ''}>
              AI Chat
            </Link>
          </li>
          <li>
            <Link href="/forums" className={pathname === '/forums' ? 'active' : ''}>
              Forums
            </Link>
          </li>
          {isLoggedIn ? (
            <>
              <li>
                <Link href="/profile" className={pathname === '/profile' ? 'active' : ''}>
                  Profile
                </Link>
              </li>
              <li>
                <button onClick={handleLogout} style={{background: 'rgba(255, 255, 255, 0.1)', padding: '0.5rem 1rem', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.2)', color: 'white', cursor: 'pointer'}}>
                  Logout
                </button>
              </li>
            </>
          ) : (
            <li>
              <Link href="/login" className={pathname === '/login' ? 'active' : ''}>
                Login
              </Link>
            </li>
          )}
        </ul>
      </div>
    </nav>
  )
}