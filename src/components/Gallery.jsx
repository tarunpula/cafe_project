import React from 'react'
import { motion, useMotionValue, useTransform } from 'framer-motion'

const pics = [
  'https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1525610553991-2bede1a236e2?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1556742044-3c52d6e88c62?q=80&w=1200&auto=format&fit=crop',
]

// container variants for staggered children
const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12 },
  },
}

// each tile fade-up
const item = {
  hidden: { opacity: 0, y: 30, scale: 0.98 },
  show:   { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: 'easeOut' } },
}

function ParallaxTile({ src, i }) {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useTransform(my, [-40, 40], [8, -8])
  const rotateY = useTransform(mx, [-40, 40], [-8, 8])

  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    mx.set(x / 4)   // dampen
    my.set(y / 4)
  }

  const onLeave = () => { mx.set(0); my.set(0) }

  return (
    <motion.div
      variants={item}
      className="over"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        borderRadius: 12,
        overflow: 'hidden',
        perspective: 800,
        transformStyle: 'preserve-3d',
        willChange: 'transform',
      }}
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 140, damping: 16 }}
    >
      <motion.div
        style={{
          borderRadius: 12,
          transformStyle: 'preserve-3d',
          rotateX,
          rotateY,
        }}
      >
        <motion.img
          src={src}
          alt={`Gallery ${i + 1}`}
          loading="lazy"
          style={{
            width: '100%',
            height: '100%',
            display: 'block',
            objectFit: 'cover',
            transformOrigin: 'center',
          }}
          whileHover={{ scale: 1.06, filter: 'brightness(1.05)' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
        {/* soft overlay for luxe depth */}
        <motion.div
          aria-hidden
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to bottom, rgba(0,0,0,0) 40%, rgba(0,0,0,0.15) 100%)',
            pointerEvents: 'none',
          }}
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        />
      </motion.div>
    </motion.div>
  )
}

export default function Gallery(){
  return (
    <section className="section">
      <div className="container">
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16}}>
          <div>
            <p className="kicker">Gallery</p>
            <h2 className="title" style={{fontSize:'clamp(2rem,5vw,3.4rem)'}}>follow <span className="gold">us</span></h2>
          </div>
          <a className="btn" href="#" aria-label="Instagram">Check out our Instagram</a>
        </div>

        <motion.div
          className="grid gallery"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {pics.map((src, i) => (
            <ParallaxTile key={i} src={src} i={i} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
