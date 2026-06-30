'use client'

import { useEffect, useRef } from 'react'

interface Particle {
  x: number; y: number; vx: number; vy: number; size: number
  alpha: number; pulse: number; speed: number; type: 'dot' | 'star' | 'sparkle'
  color: string; angle: number
}

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number
    let particles: Particle[] = []
    let mouseX = -1000, mouseY = -1000

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', (e) => { mouseX = e.clientX; mouseY = e.clientY })

    const total = Math.min(160, Math.floor((window.innerWidth * window.innerHeight) / 10000))

    const colors = ['#d4af37', '#ffd700', '#fff8dc', '#c0c0c0', '#ffffff', '#ffe4b5']

    for (let i = 0; i < total; i++) {
      const roll = Math.random()
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        size: roll < 0.6 ? Math.random() * 1.5 + 0.3 : roll < 0.85 ? Math.random() * 2.5 + 1.5 : Math.random() * 3 + 2,
        alpha: Math.random() * 0.6 + 0.1,
        pulse: Math.random() * Math.PI * 2,
        speed: 0.005 + Math.random() * 0.015,
        type: roll < 0.6 ? 'dot' : roll < 0.85 ? 'star' : 'sparkle',
        color: colors[Math.floor(Math.random() * colors.length)],
        angle: Math.random() * Math.PI * 2,
      })
    }

    function drawStar(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, color: string, alpha: number) {
      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(Math.PI / 4)
      ctx.beginPath()
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2
        const ax = r * Math.cos(a)
        const ay = r * Math.sin(a)
        const innerR = r * 0.3
        const bx = innerR * Math.cos(a + Math.PI / 4)
        const by = innerR * Math.sin(a + Math.PI / 4)
        if (i === 0) ctx.moveTo(ax, ay)
        else ctx.lineTo(ax, ay)
        ctx.lineTo(bx, by)
      }
      ctx.closePath()
      ctx.fillStyle = color
      ctx.globalAlpha = alpha * 0.8
      ctx.fill()
      ctx.globalAlpha = 1
      ctx.restore()
    }

    function drawSparkle(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, color: string, alpha: number) {
      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(Math.PI / 4)
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2
        ctx.beginPath()
        ctx.moveTo(0, 0)
        ctx.lineTo(r * Math.cos(a), r * Math.sin(a))
        ctx.strokeStyle = color
        ctx.globalAlpha = alpha
        ctx.lineWidth = 1.2
        ctx.stroke()
      }
      ctx.globalAlpha = 1
      ctx.restore()
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw subtle glow orbs scattered around
      const orbs = [
        { x: canvas.width * 0.15, y: canvas.height * 0.2, r: 150, c: 'rgba(212,175,55,0.03)' },
        { x: canvas.width * 0.8, y: canvas.height * 0.15, r: 120, c: 'rgba(255,215,0,0.02)' },
        { x: canvas.width * 0.5, y: canvas.height * 0.7, r: 180, c: 'rgba(192,192,192,0.02)' },
        { x: canvas.width * 0.9, y: canvas.height * 0.6, r: 100, c: 'rgba(212,175,55,0.025)' },
      ]
      orbs.forEach(o => {
        const grad = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r)
        grad.addColorStop(0, o.c)
        grad.addColorStop(1, 'rgba(0,0,0,0)')
        ctx.fillStyle = grad
        ctx.fillRect(o.x - o.r, o.y - o.r, o.r * 2, o.r * 2)
      })

      particles.forEach(p => {
        p.x += p.vx + Math.sin(p.pulse * 2) * 0.05
        p.y += p.vy + Math.cos(p.pulse * 2) * 0.05
        p.pulse += p.speed

        if (p.x < -10) p.x = canvas.width + 10
        if (p.x > canvas.width + 10) p.x = -10
        if (p.y < -10) p.y = canvas.height + 10
        if (p.y > canvas.height + 10) p.y = -10

        const alpha = p.alpha * (0.4 + 0.6 * (0.5 + 0.5 * Math.sin(p.pulse)))

        // Mouse interaction - gentle push
        const dx = p.x - mouseX
        const dy = p.y - mouseY
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 120) {
          p.x += dx * 0.002
          p.y += dy * 0.002
        }

        if (p.type === 'dot') {
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
          ctx.fillStyle = p.color
          ctx.globalAlpha = alpha * 0.7
          ctx.fill()
          ctx.globalAlpha = 1
        } else if (p.type === 'star') {
          drawStar(ctx, p.x, p.y, p.size, p.color, alpha)
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size * 2.5, 0, Math.PI * 2)
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2.5)
          grad.addColorStop(0, `rgba(255,215,0,${alpha * 0.12})`)
          grad.addColorStop(1, 'rgba(0,0,0,0)')
          ctx.fillStyle = grad
          ctx.fill()
        } else if (p.type === 'sparkle') {
          drawSparkle(ctx, p.x, p.y, p.size, p.color, alpha * 0.6)
          ctx.beginPath()
          ctx.arc(p.x, p.y, 1, 0, Math.PI * 2)
          ctx.fillStyle = '#ffffff'
          ctx.globalAlpha = alpha * 0.5
          ctx.fill()
          ctx.globalAlpha = 1
        }
      })

      animId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ background: 'radial-gradient(ellipse at 50% 30%, #12121f 0%, #0a0a0f 60%, #050508 100%)' }}
    />
  )
}
