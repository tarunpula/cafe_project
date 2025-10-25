import React from 'react'
import { motion } from 'framer-motion'

const REVIEWS = [
  {name:'Anna Mathew', text:'Unforgettable steak experience! Service and ambiance are second to none. We will be back!', stars:5},
  {name:'Gerrin Tom', text:'Booked private dining for our anniversary—the steak was melt-in-your-mouth and staff were amazing!', stars:5},
  {name:'Mery Elza', text:'Best steak I’ve ever had. Outstanding quality—truffle fries were to die for. Highly recommend!', stars:5},
]

// container + item variants for staggered entry
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.18 } },
}
const item = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  show:   { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: 'easeOut' } },
}

function Stars({ count = 5 }) {
  // animated shimmering stars
  return (
    <div style={{ color: 'var(--gold)', fontSize: '1.1rem', letterSpacing: 2, display:'inline-flex', gap:2 }}>
      {Array.from({ length: count }).map((_, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0.5, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.05 }}
          animate={{}}
        >
          ★
        </motion.span>
      ))}
    </div>
  )
}

export default function Reviews(){
  return (
    <section className="section" aria-label="Reviews">
      <div className="container" style={{textAlign:'center'}}>
        <motion.p
          className="kicker"
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Reviews
        </motion.p>

        <motion.h2
          className="title"
          style={{fontSize:'clamp(2rem,5vw,3.4rem)'}}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Hear Our <span className="gold">Guests</span>
        </motion.h2>

        <motion.div
          className="grid"
          style={{marginTop:24, gridTemplateColumns:'repeat(3,1fr)'}}
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {REVIEWS.map((r,i)=>(
            <motion.article
              key={i}
              className="card shadow-soft"
              variants={item}
              whileHover={{ y: -6, rotate: -0.25, boxShadow: '0 18px 40px rgba(0,0,0,.35)' }}
              transition={{ type: 'spring', stiffness: 160, damping: 18 }}
              style={{
                textAlign:'left',
                padding:'20px',
                borderRadius:'16px',
                position:'relative',
                overflow:'hidden'
              }}
            >
              {/* decorative subtle glow */}
              <motion.div
                aria-hidden
                style={{
                  position:'absolute',
                  top:-60, right:-60, width:160, height:160, borderRadius:'50%',
                  background:'radial-gradient(circle, rgba(216,179,92,.12), transparent 60%)',
                  pointerEvents:'none'
                }}
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              />

              <div style={{fontWeight:700}}>{r.name}</div>
              <div style={{opacity:.8, fontSize:14, margin:'4px 0 10px'}}>one day ago</div>
              <Stars count={r.stars} />
              <p style={{marginTop:8}}>{r.text}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
