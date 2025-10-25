import React from 'react'
import { motion } from 'framer-motion'
import Button from './Button.jsx'
import privatee from '../assets/private.jpeg'

export default function PrivateDining(){
  const img = privatee

  return (
    <section className="section">
      <div className="container">
        {/* Force a wider left panel with inline grid override */}
        <div
          className="split"
          style={{
            display: 'grid',
            gap: 28,
            gridTemplateColumns: '1.4fr 1fr', // 👈 wider image column
            alignItems: 'center',
          }}
        >
          {/* IMAGE PANEL */}
          <motion.div
            className="photo over shadow-soft"
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            whileHover={{ scale: 1.02 }}
            style={{
              borderRadius: 'var(--radius)',
              overflow: 'hidden',
              position: 'relative',
              minHeight: 420,               // 👈 taller visual
              height: '100%',
            }}
          >
            {/* Optional soft gradient overlay for premium contrast */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, rgba(0,0,0,0.05), rgba(0,0,0,0.25))',
                zIndex: 2,
                pointerEvents: 'none',
              }}
            />
            <motion.img
              src={img}
              alt="Private dining space"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
                transformOrigin: 'center',
              }}
              // slow ambient motion (premium feel)
              animate={{ scale: [1, 1.03, 1], x: [0, 8, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>

          {/* TEXT PANEL */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: { staggerChildren: 0.15 }
              }
            }}
          >
            <motion.p
              className="kicker"
              variants={{ hidden: { y: 12, opacity: 0 }, show: { y: 0, opacity: 1, transition: { duration: 0.5 } } }}
            >
              Booking
            </motion.p>

            <motion.h2
              className="title"
              style={{ fontSize: 'clamp(2rem,5vw,3.4rem)' }}
              variants={{ hidden: { y: 18, opacity: 0 }, show: { y: 0, opacity: 1, transition: { duration: 0.6 } } }}
            >
              Private &amp; <br/> Group Dining
            </motion.h2>

            <motion.p
              style={{ margin: '10px 0 18px' }}
              variants={{ hidden: { y: 12, opacity: 0 }, show: { y: 0, opacity: 1, transition: { duration: 0.6 } } }}
            >
              We specialize in memorable dining experiences—from intimate gatherings to grand celebrations.
              Personalized service, exceptional food, and a welcoming atmosphere.
            </motion.p>

            <motion.div
              variants={{ hidden: { opacity: 0, scale: 0.95 }, show: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 120, duration: 0.5 } } }}
            >
              <Button href="#">Book Now</Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
