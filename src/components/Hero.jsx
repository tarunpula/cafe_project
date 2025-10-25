import React from 'react'
import { motion } from 'framer-motion'
import Button from './Button.jsx'

export default function Hero() {
  // Ultra-clear coffee background (4K latte pour)
  const bg =
    'https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=2000&auto=format&fit=crop' // beautiful clear coffee

  return (
    <section
      id="home"
      aria-label="Welcome"
      style={{
        position: 'relative',
        overflow: 'hidden',
        height: '100vh', // full-page hero
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Animated background with parallax motion */}
      <motion.img
        src={bg}
        alt="Coffee pouring into a latte cup"
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2, ease: 'easeOut' }}
        whileHover={{ scale: 1.05 }}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'brightness(0.85) contrast(1.05)',
          zIndex: -2,
        }}
      />

      {/* Gentle floating steam / light bokeh */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            width: 120,
            height: 120,
            borderRadius: '50%',
            background:
              'radial-gradient(circle at center, rgba(255,255,255,0.18), transparent 70%)',
            top: `${60 + i * 5}%`,
            left: `${10 + i * 20}%`,
            zIndex: -1,
          }}
          animate={{
            y: [-40, -120, -40],
            opacity: [0.2, 0.6, 0.1],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Gradient overlay for luxury tone */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.45 }}
        transition={{ duration: 1.5 }}
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(to bottom right, rgba(0,0,0,0.4), rgba(0,0,0,0.7))',
          zIndex: -1,
        }}
      />

      {/* Centered hero text */}
      <div
        className="inner container"
        style={{
          textAlign: 'center',
          color: 'white',
          maxWidth: 800,
          padding: '0 20px',
        }}
      >
        {/* tagline */}
        <motion.p
          className="kicker"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{
            fontSize: '1.2rem',
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            color: '#d1b16a',
          }}
        >
          Since 1998
        </motion.p>

        {/* main heading */}
        <motion.h1
          className="title"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6 }}
          style={{
            fontSize: 'clamp(2.8rem, 6vw, 5.2rem)',
            fontWeight: 800,
            lineHeight: 1.2,
            textShadow: '0 8px 30px rgba(0,0,0,0.8)',
          }}
        >
          Welcome To{' '}
          <motion.span
            className="gold"
            animate={{
              textShadow: [
                '0 0 10px #b89d66',
                '0 0 25px #d4b26f',
                '0 0 10px #b89d66',
              ],
            }}
            transition={{ duration: 3, repeat: Infinity, repeatType: 'mirror' }}
            style={{
              color: '#d4b26f',
              fontWeight: 900,
            }}
          >
            Cafe Italia
          </motion.span>
        </motion.h1>

        {/* CTA button */}
        <motion.div
          className="cta"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.8,
            delay: 1.2,
            type: 'spring',
            stiffness: 120,
          }}
          style={{ marginTop: '2rem' }}
        >
          <Button href="#menu">View Menu</Button>
        </motion.div>
      </div>

      {/* Parallax drift (whole background movement) */}
      <motion.div
        animate={{ x: [0, -30, 30, 0], y: [0, -10, 10, 0] }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          position: 'absolute',
          inset: 0,
          background: 'transparent',
          zIndex: -3,
        }}
      />
    </section>
  )
}
