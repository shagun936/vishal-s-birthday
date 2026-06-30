'use client'

import { useEffect, useState } from 'react'
import './globals.css'
import LoadingScreen from '@/components/LoadingScreen'
import CustomCursor from '@/components/CustomCursor'
import MusicToggle from '@/components/MusicToggle'
import ParticleBackground from '@/components/ParticleBackground'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <html lang="en">
      <head>
        <title>Happy Birthday Vishal</title>
        <meta name="description" content="A birthday diary for Vishal" />
      </head>
      <body>
        {loading && <LoadingScreen />}
        <div className={`transition-opacity duration-1000 ${loading ? 'opacity-0' : 'opacity-100'}`}>
          <ParticleBackground />
          <CustomCursor />
          <MusicToggle />
          {children}
        </div>
      </body>
    </html>
  )
}
