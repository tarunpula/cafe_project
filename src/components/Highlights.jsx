import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import bal from '../assets/Baklava.jpeg'
import kab from '../assets/Kebab.jpeg'

const items = [
  { name: 'Adana Kebab', img: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?q=80&w=1400&auto=format&fit=crop' },
  { name: 'Meze Platter', img: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?q=80&w=1400&auto=format&fit=crop' },
  { name: 'Baklava', img: bal },
  { name: 'Kebab Platter', img: kab },
]

export default function Highlights() {
  const [flippedIndex, setFlippedIndex] = useState(null)

  // auto-flip each card every few seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setFlippedIndex((prev) => (prev === null ? 0 : (prev + 1) % items.length))
    }, 3000) // flip every 3 seconds

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="section" id="highlights">
      <div className="container">
        <p className="kicker">Our top picks this month</p>
        <h2 className="title" style={{ fontSize: 'clamp(2rem,5vw,3.6rem)' }}>
          Monthly <span className="gold">Highlights</span>
        </h2>

        <div
          className="grid cards"
          style={{
            marginTop: 24,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 24,
          }}
        >
          {items.map((it, i) => {
            const isFlipped = flippedIndex === i
            return (
              <div key={i} style={{ perspective: 1000 }}>
                <motion.div
                  className="card shadow-soft"
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.8, ease: 'easeInOut' }}
                  style={{
                    height: 360,
                    position: 'relative',
                    transformStyle: 'preserve-3d',
                    borderRadius: 16,
                    overflow: 'hidden',
                  }}
                >
                  {/* FRONT SIDE */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      backfaceVisibility: 'hidden',
                    }}
                  >
                    <img
                      src={it.img}
                      alt={it.name}
                      style={{
                        height: '100%',
                        width: '100%',
                        objectFit: 'cover',
                        display: 'block',
                      }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        left: 18,
                        bottom: 18,
                        color: 'white',
                        fontWeight: 800,
                        fontSize: '1.2rem',
                        textShadow: '0 6px 16px rgba(0,0,0,.6)',
                      }}
                    >
                      {it.name}
                    </div>
                  </div>

                  {/* BACK SIDE (just image) */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                      overflow: 'hidden',
                    }}
                  >
                    <img
                      src={it.img}
                      alt={`${it.name} back`}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        filter: 'brightness(0.9)',
                        transform: 'scale(1.05)',
                        transition: 'transform 0.6s ease',
                      }}
                    />
                  </div>
                </motion.div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
