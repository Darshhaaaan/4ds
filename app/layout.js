'use client'
import { useEffect, useState } from 'react'
import './globals.css'
import ClickSpark from '../clickspark';

export default function RootLayout({ children }) {
  const [showSplash, setShowSplash] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false)
    }, 2600)
    return () => clearTimeout(timer)
  }, [])

  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>HerSpace - Safe Space for Girls</title>
      </head>
      <body>
        <ClickSpark
      sparkColor='#fff'
      sparkSize={10}
      sparkRadius={45}
      sparkCount={8}
      duration={800}>
        {showSplash && (
          <div className="splash-screen">
            <div className="splash-content">
              <div className="splash-logo">💜</div>
              <div className="splash-title">HerSpace</div>
              <div className="splash-subtitle">A Safe Space for Girls</div>
            </div>
          </div>
        )}
        {children}
        </ClickSpark>
      </body>
    </html>
  )
}
