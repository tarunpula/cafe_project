import React, { useState, useEffect } from 'react'
import { LuArrowLeft, LuArrowRight } from 'react-icons/lu'
import { motion, AnimatePresence } from 'framer-motion'
import Classic from '../assets/Classic.jpg'
import Pasta from '../assets/Pasta.jpg'
import Choco from '../assets/Chocolate.jpeg'

const specials = [
  { title: 'Classic Ribeye Steak', img: Classic },
  { title: 'Pasta Alfredo', img: Pasta },
  { title: 'Chocolate Lava Cake', img: Choco },
]

export default function Specials() {
  const [index, setIndex] = useState(0)

  // Auto move every 2 seconds (2000ms)
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % specials.length)
    }, 2000) // change speed here (2000 = 2 seconds)
    return () => clearInterval(interval)
  }, [])

  const prev = () => setIndex((index - 1 + specials.length) % specials.length)
  const next = () => setIndex((index + 1) % specials.length)
  const current = specials[index]

  return (
    <section className="section specials">
      <div className="container" style={{ textAlign: 'center' }}>
        {/* Header */}
        <motion.p
          className="kicker"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Our Menu
        </motion.p>

        <motion.h2
          className="title"
          style={{ fontSize: 'clamp(2rem,5vw,3.4rem)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Our <span className="gold">Specials</span>
        </motion.h2>

        {/* Main Image Animation */}
        <div
          style={{
            marginInline: 'auto',
            marginTop: 28,
            position: 'relative',
            background: 'transparent',
            overflow: 'hidden',
          }}
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={current.title}
              src={current.img}
              alt={current.title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
              style={{
                width: 'min(520px, 90%)',
                margin: '20px auto 0',
                display: 'block',
                borderRadius: '12px',
                objectFit: 'cover',
                boxShadow: '0 12px 40px rgba(0,0,0,.35)',
              }}
            />
          </AnimatePresence>

          {/* Title Animation */}
          <motion.h3
            key={current.title + '-text'}
            style={{
              marginTop: 18,
              fontSize: '1.5rem',
              fontWeight: 700,
            }}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {current.title}
          </motion.h3>

         
        </div>
      </div>
    </section>
  )
}
