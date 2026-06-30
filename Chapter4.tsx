'use client'

import { motion } from 'framer-motion'
import { chapters } from '@/data/content'
import ScrollReveal from './ScrollReveal'
import TypewriterText from './TypewriterText'

export default function Chapter4() {
  const { four } = chapters

  return (
    <section id="chapter-4" className="page-section flex items-center justify-center relative">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-gold/10"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              fontSize: `${Math.random() * 16 + 8}px`,
            }}
            animate={{
              opacity: [0, 0.5, 0],
              scale: [0.5, 1, 0.5],
              y: [0, -30, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          >
            ✦
          </motion.div>
        ))}
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        <ScrollReveal>
          <span className="text-gold/50 text-sm tracking-[0.3em] uppercase mb-2 block text-center">Page 4</span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-gradient mb-12 text-center">
            {four.title}
          </h2>
        </ScrollReveal>

        <div className="space-y-8">
          {four.content.map((paragraph, i) => (
            <ScrollReveal key={i} delay={i * 0.2}>
              <motion.div
                className="glass rounded-sm p-6 md:p-8 border border-white/5"
                whileHover={{ borderColor: 'rgba(212, 175, 55, 0.3)' }}
              >
                <p className="text-lg md:text-xl leading-relaxed text-silver/80">
                  <TypewriterText text={paragraph} delay={i * 0.5} />
                </p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={1.5}>
          <motion.div
            className="mt-12 text-center"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 2 }}
          >
            <p className="text-2xl md:text-3xl font-heading font-bold text-gold text-shadow-glow">
              {four.finalWish}
            </p>
          </motion.div>
        </ScrollReveal>

        <div className="mt-16 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      </div>
    </section>
  )
}
