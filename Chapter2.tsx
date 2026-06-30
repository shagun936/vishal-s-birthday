'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { chapters } from '@/data/content'
import ScrollReveal from './ScrollReveal'

export default function Chapter2() {
  const { two } = chapters
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null)

  return (
    <section id="chapter-2" className="page-section">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <span className="text-gold/50 text-sm tracking-[0.3em] uppercase mb-2 block">Page 2</span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-gradient mb-2">{two.title}</h2>
          <p className="text-muted-text mb-2">{two.subtitle}</p>
          <p className="text-silver/60 text-sm mb-12">{two.description}</p>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {two.photos.map((photo, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <motion.div
                className="group relative bg-charcoal/80 p-3 rounded-sm shadow-xl cursor-pointer 
                           border border-white/5 hover:border-gold/30 transition-colors duration-500"
                whileHover={{ y: -8, rotateZ: Math.random() * 4 - 2 }}
                onClick={() => setSelectedPhoto(i)}
              >
                <div className="relative overflow-hidden rounded-sm aspect-square">
                  <img
                    src={photo.src}
                    alt=""
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-midnight/0 group-hover:bg-midnight/20 transition-colors duration-500" />
                </div>
                <p className="mt-2 text-center text-gold/70 text-sm font-handwritten">
                  {photo.caption}
                </p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        <AnimatePresence>
          {selectedPhoto !== null && (
            <motion.div
              className="fixed inset-0 z-[80] flex items-center justify-center bg-midnight/95 backdrop-blur-xl p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPhoto(null)}
            >
              <motion.div
                className="relative max-w-3xl w-full max-h-[90vh]"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.4 }}
                onClick={e => e.stopPropagation()}
              >
                <button
                  className="absolute -top-10 right-0 text-silver/60 hover:text-gold transition-colors text-sm tracking-widest uppercase"
                  onClick={() => setSelectedPhoto(null)}
                >
                  Close ✕
                </button>
                <img
                  src={two.photos[selectedPhoto].src}
                  alt=""
                  className="w-full max-h-[75vh] object-contain rounded-sm shadow-2xl"
                />
                <p className="mt-4 text-center text-gold font-handwritten text-xl">
                  {two.photos[selectedPhoto].caption}
                </p>
                <div className="flex justify-center gap-4 mt-4">
                  {selectedPhoto > 0 && (
                    <button
                      className="text-gold/60 hover:text-gold transition-colors text-sm"
                      onClick={() => setSelectedPhoto(selectedPhoto - 1)}
                    >
                      ← Previous
                    </button>
                  )}
                  {selectedPhoto < two.photos.length - 1 && (
                    <button
                      className="text-gold/60 hover:text-gold transition-colors text-sm"
                      onClick={() => setSelectedPhoto(selectedPhoto + 1)}
                    >
                      Next →
                    </button>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-16 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      </div>
    </section>
  )
}
