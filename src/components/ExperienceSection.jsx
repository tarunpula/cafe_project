import React from 'react'
import { motion } from 'framer-motion'
import food from '../assets/food.jpg'
import drinks from '../assets/drinks.jpg'
import atmosphere from '../assets/atmosphere.jpg'

const blocks = [
  { title: 'Food', img: food, text: 'Warm lighting, cozy corners, and a lively vibe that feels like home.' },
  { title: 'Drinks', img: drinks, text: 'Warm lighting, cozy corners, and a lively vibe that feels like home.' },
  { title: 'Atmosphere', img:atmosphere, text: 'Warm lighting, cozy corners, and a lively vibe that feels like home.' },
]

// elegant fade-up animation
const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.7, ease: 'easeOut' },
  }),
}

export default function ExperienceSection() {
  return (
    <section className="section" id="about">
      <div className="container">
        <motion.p
          className="kicker"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          We Offer
        </motion.p>

        <motion.h2
          className="title"
          style={{ fontSize: 'clamp(2rem,5vw,3.6rem)' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Unforgettable Dining <span className="gold">Experience</span>
        </motion.h2>

        <div className="grid" style={{ marginTop: 24, gap: 36 }}>
          {blocks.map((b, i) => (
            <motion.div
              key={i}
              className="over shadow-soft"
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              style={{
                borderRadius: 'var(--radius)',
                overflow: 'hidden',
                position: 'relative',
                height: '400px',
                boxShadow: '0 12px 40px rgba(0,0,0,.35)',
              }}
              whileHover={{ scale: 1.03 }}
            >
              <motion.img
                src={b.img}
                alt={b.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
                initial={{ scale: 1.1 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
              />

              <motion.div
                style={{
                  position: 'absolute',
                  left: 24,
                  top: 24,
                  fontWeight: 800,
                  fontSize: '2.2rem',
                  color: 'whitesmoke',
                  textShadow: '0 4px 12px rgba(0,0,0,0.6)',
                }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              >
                {b.title}
              </motion.div>

              <motion.div
                style={{
                  position: 'absolute',
                  left: 24,
                  bottom: 24,
                  maxWidth: 540,
                  color: '#f3f3f3',
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                <p>{b.text}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
