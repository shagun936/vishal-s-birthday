'use client'

import { motion } from 'framer-motion'
import { chapters } from '@/data/content'
import ScrollReveal from './ScrollReveal'

export default function Chapter5() {
  const { five } = chapters

  return (
    <section id="chapter-5" className="page-section flex items-center justify-center">
      <div className="max-w-3xl mx-auto">
        <ScrollReveal>
          <span className="text-gold/50 text-sm tracking-[0.3em] uppercase mb-2 block">Page 5</span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-gradient mb-12">{five.title}</h2>
        </ScrollReveal>

        <div className="space-y-8">
          {five.content.map((paragraph, i) => (
            <ScrollReveal key={i} delay={i * 0.12}>
              <motion.div
                className="relative pl-8 border-l border-gold/20"
                whileHover={{ borderColor: 'rgba(212, 175, 55, 0.5)', x: 5 }}
                transition={{ duration: 0.3 }}
              >
                <div className="absolute left-0 top-1 w-3 h-3 -translate-x-[6.5px] rounded-full bg-gold/30 glow-border" />
                <p className="text-lg md:text-xl leading-relaxed text-silver/80">
                  {paragraph}
                </p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.9}>
          <motion.p
            className="mt-12 text-2xl md:text-3xl font-heading font-bold text-gradient text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            {five.closing}
          </motion.p>
        </ScrollReveal>

        <ScrollReveal delay={1.2}>
          <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 1.5 }}
          >
            <p className="text-muted-text text-sm tracking-[0.3em] uppercase">
              — The End (for now) —
            </p>
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  )
}
