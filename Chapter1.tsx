'use client'

import { motion } from 'framer-motion'
import { chapters } from '@/data/content'
import ScrollReveal from './ScrollReveal'

export default function Chapter1() {
  const { one } = chapters

  return (
    <section id="chapter-1" className="page-section flex items-center justify-center">
      <div className="max-w-3xl mx-auto relative">
        <ScrollReveal>
          <span className="text-gold/50 text-sm tracking-[0.3em] uppercase mb-2 block">Page 1</span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-gradient mb-2">{one.title}</h2>
          <p className="text-muted-text text-sm mb-12 tracking-wider">{one.date}</p>
        </ScrollReveal>

        <div className="space-y-8">
          {one.content.map((paragraph, i) => (
            <ScrollReveal key={i} delay={i * 0.15}>
              <motion.p
                className="text-lg md:text-xl leading-relaxed text-silver/80"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.3 }}
              >
                {paragraph}
              </motion.p>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.8}>
          <motion.p
            className="mt-12 text-gold/60 font-handwritten text-2xl"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 1 }}
          >
            {one.closing}
          </motion.p>
        </ScrollReveal>

        <div className="mt-16 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      </div>
    </section>
  )
}
