import React from 'react'
import { motion } from 'framer-motion'
import Button from './Button.jsx'
import pastry from '../assets/pastry.jpg'
import italian from '../assets/italian.jpg'
import coffee from '../assets/coffee.jpg'

const cards = [
  { title: 'Italian Dishes', img: italian },
  { title: 'Pastry', img: pastry },
  { title: 'Coffee', img: coffee },
]

// motion variants for staggered entry
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.25,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
}

export default function MenuSection() {
  return (
    <section className="section" id="menu">
      <div className="container">
        <motion.p
          className="kicker"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Explore Menu
        </motion.p>

        <motion.h2
          className="title"
          style={{ fontSize: 'clamp(2rem,5vw,3.6rem)' }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Our <span className="gold">Menu</span>
        </motion.h2>

        {/* Grid with staggered children */}
        <motion.div
          className="grid cards"
          style={{ marginTop: 32 }}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {cards.map((c, i) => (
            <motion.article
              key={i}
              className="menu-card card shadow-soft over"
              variants={cardVariants}
              whileHover={{
                scale: 1.05,
                rotate: -1,
                boxShadow: '0 12px 40px rgba(0,0,0,0.3)',
              }}
              transition={{ type: 'spring', stiffness: 150 }}
              style={{
                borderRadius: '16px',
                overflow: 'hidden',
                cursor: 'pointer',
                position: 'relative',
              }}
            >
              <motion.img
                src={c.img}
                alt={c.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                  filter: 'brightness(0.9)',
                }}
                whileHover={{ scale: 1.1, filter: 'brightness(1)' }}
                transition={{ duration: 0.6 }}
              />
              <motion.div
                className="label"
                style={{
                  position: 'absolute',
                  bottom: 20,
                  left: 20,
                  color: 'white',
                  fontSize: '1.4rem',
                  fontWeight: 700,
                  textShadow: '0 4px 12px rgba(0,0,0,0.7)',
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                {c.title}
              </motion.div>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          style={{ textAlign: 'center', marginTop: 24 }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <Button href="#highlights">View Menu</Button>
        </motion.div>
      </div>
    </section>
  )
}
