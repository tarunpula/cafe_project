import React from 'react'
import logo from '../assets/logo.svg'
export default function Footer(){
  return (
    <footer>
      <div className="container">
        <img src={logo} alt="Cafe Italia" width="140" height="40" style={{opacity:.9}}/>
        <div style={{display:'flex', gap:16, justifyContent:'center', marginTop:12, flexWrap:'wrap'}}>
          <a href="#home">Home</a>
          <a href="#menu">Menu</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
        <p style={{marginTop:16, color:'#aaa'}}>© 2025 Cafe Italia. All rights reserved.</p>
      </div>
    </footer>
  )
}
