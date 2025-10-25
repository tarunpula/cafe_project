import React from 'react'
export default function Contact(){
  return (
    <section className="section" id="contact">
      <div className="container">
        <h2 className="title" style={{fontSize:'clamp(2rem,5vw,3.2rem)'}}>Contact <span className="gold">Us</span></h2>
        <div className="contact-grid" style={{marginTop:18}}>
          <div className="card shadow-soft" style={{padding:'18px'}}>
            <div className="kicker">Booking Request</div>
            <h3 style={{marginTop:8}}>0161 795 5502</h3>
          </div>
          <div className="card shadow-soft" style={{padding:'18px'}}>
            <div className="kicker">Location</div>
            <p>2 Bury Old Road,<br/>Manchester, M8 9JN</p>
          </div>
          <div className="card shadow-soft" style={{padding:'18px'}}>
            <div className="kicker">Opening Hours</div>
            <p>Mon - Sat: 11:00am - 11:30pm<br/>Sun: 12:00pm - 11:00pm</p>
          </div>
        </div>
      </div>
    </section>
  )
}
