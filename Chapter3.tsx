'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { chapters } from '@/data/content'
import ScrollReveal from './ScrollReveal'

export default function Chapter3() {
  const { three } = chapters
  const [opened, setOpened] = useState(false)
  const [msgIndex, setMsgIndex] = useState(-1)

  useEffect(() => {
    if (!opened) return
    const timers: ReturnType<typeof setTimeout>[] = []
    three.messages.forEach((_, i) => {
      timers.push(setTimeout(() => setMsgIndex(i), 800 + i * 1200))
    })
    return () => timers.forEach(clearTimeout)
  }, [opened])

  const particles = [...Array(40)]

  return (
    <section id="chapter-3" className="page-section flex items-center justify-center relative overflow-hidden">
      {opened && (
        <div className="absolute inset-0 pointer-events-none">
          {particles.map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 rounded-full"
              style={{
                background: ['#d4af37', '#ffd700', '#ff6b6b', '#ff9ff3', '#fff'][i % 5],
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              initial={{ opacity: 0, scale: 0, y: 0 }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0],
                y: [0, -80 - Math.random() * 120],
                x: [0, (Math.random() - 0.5) * 100],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 3,
              }}
            />
          ))}
        </div>
      )}

      <div className="max-w-3xl mx-auto relative z-10">
        <ScrollReveal>
          <span className="text-gold/50 text-sm tracking-[0.3em] uppercase mb-2 block">Page 3</span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-gradient mb-2">{three.title}</h2>
          <p className="text-muted-text mb-12">{three.subtitle}</p>
        </ScrollReveal>

        {!opened ? (
          <ScrollReveal delay={0.3}>
            <motion.div
              className="relative cursor-pointer mx-auto max-w-sm"
              whileHover={{ scale: 1.02 }}
              onClick={() => setOpened(true)}
            >
              <motion.div
                className="glass-strong rounded-sm p-10 text-center border border-gold/20"
                animate={{ boxShadow: ['0 0 20px rgba(212,175,55,0.1)', '0 0 40px rgba(212,175,55,0.25)', '0 0 20px rgba(212,175,55,0.1)'] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <motion.div
                  className="text-5xl mb-4"
                  animate={{ y: [0, -8, 0], rotate: [0, -5, 5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  ✉️
                </motion.div>
                <p className="text-gold text-lg font-heading tracking-wider mb-3">You have a message</p>
                <div className="w-12 h-px bg-gold/40 mx-auto mb-3" />
                <p className="text-silver/50 text-sm">Tap to open</p>
                <motion.div
                  className="mt-4 text-2xl"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  👇
                </motion.div>
              </motion.div>
            </motion.div>
          </ScrollReveal>
        ) : (
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="glass-strong rounded-sm p-8 border border-gold/20 text-center"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <motion.div
                className="text-4xl mb-4"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                🎂
              </motion.div>
              <p className="text-xl md:text-2xl font-heading text-gold text-shadow-glow">
                SURPRISE!
              </p>
            </motion.div>

            <AnimatePresence>
              {three.messages.map((msg, i) => (
                msgIndex >= i && (
                  <motion.div
                    key={i}
                    className="glass rounded-sm p-6 border-l-2 border-gold/40"
                    initial={{ opacity: 0, x: -40, rotateY: -10 }}
                    animate={{ opacity: 1, x: 0, rotateY: 0 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                  >
                    <div className="flex gap-3 items-start">
                      <span className="text-gold/50 text-sm mt-0.5">✦</span>
                      <p className="text-silver/80 text-lg leading-relaxed">{msg}</p>
                    </div>
                  </motion.div>
                )
              ))}
            </AnimatePresence>

            {msgIndex >= three.messages.length - 1 && (
              <motion.div
                className="mt-8 text-center"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <div className="glass-strong rounded-sm p-8 border border-gold/30 inline-block">
                  <motion.p
                    className="text-xl md:text-2xl font-heading font-bold text-gradient text-shadow-glow"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    {three.reveal}
                  </motion.p>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        <div className="mt-16 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      </div>
    </section>
  )
}
