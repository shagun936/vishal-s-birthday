'use client'

import { motion } from 'framer-motion'

interface TypewriterTextProps {
  text: string
  delay?: number
  className?: string
}

export default function TypewriterText({ text, delay = 0, className = '' }: TypewriterTextProps) {
  return (
    <span className={`inline-block ${className}`}>
      {text.split('').map((char, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.05, delay: delay + i * 0.03 }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  )
}
