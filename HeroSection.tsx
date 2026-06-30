'use client'

import { motion } from 'framer-motion'
import { heroContent } from '@/data/content'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mb-4"
        >
          <span className="text-gold/60 text-sm tracking-[0.4em] uppercase">Dear</span>
        </motion.div>

        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.1 }}
        >
          {'Happy Birthday'.split('').map((char, i) => (
            <motion.span
              key={i}
              className="inline-block text-gradient"
              initial={{ opacity: 0, y: 50, rotateX: -90 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.5, delay: 1 + i * 0.05, ease: 'easeOut' }}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 2.2 }}
        >
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold mb-8">
            <span className="text-shadow-glow">{heroContent.name}</span>
          </h2>
        </motion.div>

        <motion.p
          className="text-silver/60 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.8 }}
        >
          {heroContent.subtitle}
        </motion.p>

        <motion.a
          href="#chapter-1"
          className="inline-flex items-center gap-3 px-8 py-4 border border-gold/40 rounded-full text-gold 
                     hover:bg-gold/10 transition-all duration-500 group text-sm tracking-widest uppercase"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 3.2 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span>{heroContent.cta}</span>
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </motion.a>

        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: 4 }}
        >
          <div className="w-6 h-10 border border-silver/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-gold/50 rounded-full" />
          </div>
        </motion.div>
      </div>

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-gold/3 rounded-full blur-3xl" />
      </div>
    </section>
  )
}
