'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const CANDLE_COUNT = 15

function getCandlePositions(count: number) {
  const positions = []
  const cols = 5
  const rows = Math.ceil(count / cols)
  for (let i = 0; i < count; i++) {
    const row = Math.floor(i / cols)
    const col = i % cols
    const xOffset = (col - 2) * 22
    const yOffset = (row - 1) * 26
    positions.push({ x: xOffset, y: yOffset })
  }
  return positions
}

export default function CakeSection() {
  const [lit, setLit] = useState<boolean[]>(Array(CANDLE_COUNT).fill(true))
  const [showCake, setShowCake] = useState(false)
  const [celebrating, setCelebrating] = useState(false)
  const [blowProgress, setBlowProgress] = useState(0)

  const allOut = lit.every(l => !l)

  const blowCandle = useCallback((i: number) => {
    setLit(prev => {
      if (!prev[i]) return prev
      const next = [...prev]
      next[i] = false
      const outCount = next.filter(l => !l).length + 1
      setBlowProgress(outCount / CANDLE_COUNT)
      if (next.every(l => !l)) {
        setTimeout(() => setCelebrating(true), 300)
      }
      return next
    })
  }, [])

  const blowAll = useCallback(() => {
    let i = 0
    const interval = setInterval(() => {
      if (i >= CANDLE_COUNT) { clearInterval(interval); return }
      blowCandle(i)
      i++
    }, 120)
  }, [blowCandle])

  useEffect(() => {
    const timer = setTimeout(() => setShowCake(true), 300)
    return () => clearTimeout(timer)
  }, [])

  const candlePositions = getCandlePositions(CANDLE_COUNT)

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-20">
      <div className="absolute inset-0 bg-gradient-to-b from-midnight via-charcoal/80 to-midnight" />

      <AnimatePresence>
        {celebrating && (
          <motion.div
            className="fixed inset-0 z-50 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {[...Array(80)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${-10}%`,
                  fontSize: `${Math.random() * 20 + 10}px`,
                }}
                initial={{ y: -20, opacity: 1, rotate: 0 }}
                animate={{
                  y: '110vh',
                  opacity: [1, 1, 0],
                  rotate: Math.random() * 720 - 360,
                  x: (Math.random() - 0.5) * 200,
                }}
                transition={{
                  duration: 2 + Math.random() * 3,
                  delay: Math.random() * 2,
                  ease: 'easeIn',
                }}
              >
                {['✨', '🎉', '🎊', '🌟', '⭐', '💫', '❤️', '🔥', '🎂'][i % 9]}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <span className="text-gold/50 text-sm tracking-[0.3em] uppercase block mb-2">Make a Wish</span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-gradient">
            Birthday Cake
          </h2>
          <p className="text-silver/50 text-sm mt-2">
            {allOut ? 'All wishes made!' : `Tap the candles to blow them out  (${lit.filter(l => !l).length}/${CANDLE_COUNT})`}
          </p>
          {allOut && (
            <motion.p
              className="text-gold text-xl font-heading mt-2 text-shadow-glow"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.5 }}
            >
              Happy Birthday, Vishal! 🎉
            </motion.p>
          )}
        </motion.div>

        <motion.div
          className="relative select-none"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3, type: 'spring' }}
        >
          <svg width="400" height="400" viewBox="0 0 400 400" className="overflow-visible">
            <defs>
              <radialGradient id="candleGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ffd700" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#ffd700" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="cakeBase" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8B4513" />
                <stop offset="100%" stopColor="#4a2500" />
              </linearGradient>
              <linearGradient id="cakeMid" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#A0522D" />
                <stop offset="100%" stopColor="#5C2E00" />
              </linearGradient>
              <linearGradient id="cakeTop" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8B4513" />
                <stop offset="100%" stopColor="#6B3410" />
              </linearGradient>
              <linearGradient id="frosting" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFF8DC" />
                <stop offset="100%" stopColor="#F5DEB3" />
              </linearGradient>
            </defs>

            <g className={showCake ? 'opacity-100' : 'opacity-0'} style={{ transition: 'opacity 0.8s' }}>
              {/* Plate */}
              <ellipse cx="200" cy="375" rx="180" ry="18" fill="#2a2a3e" stroke="#3a3a4e" strokeWidth="1" />

              {/* Bottom tier */}
              <rect x="55" y="280" width="290" height="90" rx="8" fill="url(#cakeBase)" />
              <rect x="55" y="278" width="290" height="10" rx="4" fill="url(#frosting)" opacity="0.85" />
              <rect x="55" y="358" width="290" height="8" rx="3" fill="url(#frosting)" opacity="0.5" />
              <ellipse cx="200" cy="280" rx="145" ry="14" fill="#8B4513" />
              <ellipse cx="200" cy="278" rx="145" ry="7" fill="url(#frosting)" opacity="0.7" />
              {/* Bottom tier decorations */}
              {[...Array(10)].map((_, i) => {
                const angle = (i / 10) * Math.PI * 2
                return (
                  <circle
                    key={i}
                    cx={200 + 125 * Math.cos(angle - Math.PI / 2)}
                    cy={310 + 30 * Math.sin(angle - Math.PI / 2)}
                    r="3.5" fill="#d4af37" opacity="0.5"
                  />
                )
              })}

              {/* Middle tier */}
              <rect x="105" y="195" width="190" height="85" rx="6" fill="url(#cakeMid)" />
              <rect x="105" y="193" width="190" height="9" rx="3" fill="url(#frosting)" opacity="0.85" />
              <ellipse cx="200" cy="195" rx="95" ry="11" fill="#A0522D" />
              <ellipse cx="200" cy="193" rx="95" ry="6" fill="url(#frosting)" opacity="0.7" />
              {/* Drip frosting */}
              {[...Array(7)].map((_, i) => (
                <path
                  key={i}
                  d={`M ${125 + i * 22} 202 Q ${125 + i * 22} 212 ${125 + i * 22} 208`}
                  stroke="#FFF8DC" strokeWidth="4" fill="none" opacity="0.4"
                />
              ))}

              {/* Top tier */}
              <rect x="145" y="120" width="110" height="75" rx="5" fill="url(#cakeTop)" />
              <rect x="145" y="118" width="110" height="8" rx="3" fill="url(#frosting)" opacity="0.85" />
              <ellipse cx="200" cy="120" rx="55" ry="10" fill="#8B4513" />
              <ellipse cx="200" cy="118" rx="55" ry="5" fill="url(#frosting)" opacity="0.7" />

              {/* Cake topper text */}
              <text x="200" y="155" textAnchor="middle" fill="#d4af37" fontSize="11" fontWeight="bold" fontFamily="serif" opacity="0.6">
                Happy Birthday
              </text>

              {/* Candles — all bottoms at y=118 (top of cake surface) */}
              {candlePositions.map((pos, i) => {
                const row = Math.floor(i / 5)
                const candleH = 50 - row * 8
                const candleTop = 118 - candleH
                const stripeY = candleTop + candleH * 0.55
                const flameY = candleTop - 2
                return (
                  <g key={i}>
                    {/* Candle body */}
                    <rect
                      x={200 + pos.x - 3.5}
                      y={candleTop}
                      width="7"
                      height={candleH}
                      rx="1.5"
                      fill={lit[i] ? '#ff6b6b' : '#555'}
                      stroke={lit[i] ? '#e05555' : '#444'}
                      strokeWidth="0.5"
                      style={{ transition: 'fill 0.5s, stroke 0.5s' }}
                    />
                    {/* Stripe */}
                    <rect
                      x={200 + pos.x - 3.5}
                      y={stripeY}
                      width="7"
                      height="2.5"
                      fill={lit[i] ? '#ffd700' : '#777'}
                      style={{ transition: 'fill 0.5s' }}
                    />
                    {/* Wick */}
                    <line
                      x1={200 + pos.x}
                      y1={candleTop}
                      x2={200 + pos.x}
                      y2={flameY + 3}
                      stroke="#333"
                      strokeWidth="0.8"
                    />
                    {/* Flame glow */}
                    {lit[i] && (
                      <circle
                        cx={200 + pos.x}
                        cy={flameY}
                        r="14"
                        fill="url(#candleGlow)"
                        style={{ pointerEvents: 'none' }}
                      />
                    )}
                    {/* Flame */}
                    {lit[i] && (
                      <g style={{ cursor: 'pointer' }} onClick={() => blowCandle(i)}>
                        <motion.ellipse
                          cx={200 + pos.x}
                          cy={flameY}
                          rx="3.5" ry="8"
                          fill="#ffd700"
                          animate={{ rx: [3.5, 4.5, 3, 4, 3.5], ry: [8, 7, 9, 6, 8], opacity: [1, 0.9, 1, 0.95, 1] }}
                          transition={{ duration: 0.5, repeat: Infinity }}
                        />
                        <motion.ellipse
                          cx={200 + pos.x}
                          cy={flameY + 2}
                          rx="2" ry="5"
                          fill="#ff6b35"
                          animate={{ ry: [5, 4, 6, 4.5, 5], opacity: [1, 0.8, 1, 0.85, 1] }}
                          transition={{ duration: 0.4, repeat: Infinity }}
                        />
                        <motion.ellipse
                          cx={200 + pos.x}
                          cy={flameY + 3.5}
                          rx="1" ry="3"
                          fill="#fff"
                          animate={{ ry: [3, 2.5, 3.5, 2, 3] }}
                          transition={{ duration: 0.3, repeat: Infinity }}
                        />
                      </g>
                    )}
                    {/* Extinguished smoke */}
                    <AnimatePresence>
                      {!lit[i] && (
                        <motion.g>
                          <motion.circle
                            cx={200 + pos.x} cy={flameY} r="2" fill="#888"
                            initial={{ opacity: 0.6, scale: 1, y: 0 }}
                            animate={{ opacity: 0, scale: 3, y: -30 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.8 }}
                          />
                          <motion.circle
                            cx={200 + pos.x - 3} cy={flameY} r="1.5" fill="#888"
                            initial={{ opacity: 0.4, scale: 1, y: 0 }}
                            animate={{ opacity: 0, scale: 2.5, y: -25, x: -5 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 1 }}
                          />
                        </motion.g>
                      )}
                    </AnimatePresence>
                  </g>
                )
              })}
            </g>
          </svg>

          {/* Progress bar */}
          <div className="mt-6 w-full max-w-xs mx-auto">
            <div className="h-1 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-gold/50 via-gold to-gold/50 rounded-full"
                animate={{ width: `${blowProgress * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>

          {/* Blow All button */}
          {!allOut && (
            <motion.button
              className="mt-6 mx-auto block px-6 py-2 border border-gold/40 rounded-full text-gold/80 
                         text-sm tracking-widest uppercase hover:bg-gold/10 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={blowAll}
            >
              🎂 Blow All Candles
            </motion.button>
          )}
        </motion.div>
      </div>
    </section>
  )
}
