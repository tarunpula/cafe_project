import React from 'react'
import { LuUtensils } from 'react-icons/lu'
import { motion } from 'framer-motion'

export default function ScrollToMenuFab() {
  const go = (e) => {
    e.preventDefault()
    document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.a
      href="#menu"
      onClick={go}
      aria-label="View menu"
      initial={{ opacity: 0, y: 50, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.8,
        ease: 'easeOut',
        delay: 1.2, // appear slightly after hero
      }}
      whileHover={{
        rotate: [0, -10, 10, -8, 8, 0],
        transition: { duration: 0.8, ease: 'easeInOut' },
      }}
      whileTap={{ scale: 0.9 }}
      style={{
        position: 'fixed',
        bottom: 24,
        right: 24,
        zIndex: 999,
        background: 'linear-gradient(135deg, #f9d976, #f39f86)',
        borderRadius: '50%',
        width: 64,
        height: 64,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        boxShadow: '0 10px 20px rgba(0,0,0,0.25)',
        cursor: 'pointer',
      }}
    >
      <motion.div
        animate={{
          rotate: [0, 15, -15, 0],
          y: [0, -2, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 3,
          ease: 'easeInOut',
        }}
      >
        <LuUtensils size={28} />
      </motion.div>
    </motion.a>
  )
}
