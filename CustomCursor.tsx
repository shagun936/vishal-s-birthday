'use client'

import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const trailRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let mouseX = 0, mouseY = 0
    let cursorX = 0, cursorY = 0

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${mouseX - 12}px, ${mouseY - 12}px)`
      }
    }

    const animateTrail = () => {
      cursorX += (mouseX - cursorX) * 0.08
      cursorY += (mouseY - cursorY) * 0.08
      if (trailRef.current) {
        trailRef.current.style.transform = `translate(${cursorX - 4}px, ${cursorY - 4}px)`
      }
      requestAnimationFrame(animateTrail)
    }

    document.addEventListener('mousemove', onMove)
    animateTrail()

    return () => document.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-6 h-6 border border-gold/50 rounded-full pointer-events-none z-[9999] transition-transform duration-75 mix-blend-difference"
        style={{ transform: 'translate(-12px, -12px)' }}
      />
      <div
        ref={trailRef}
        className="fixed top-0 left-0 w-2 h-2 bg-gold/30 rounded-full pointer-events-none z-[9998]"
        style={{ transform: 'translate(-4px, -4px)' }}
      />
    </>
  )
}
