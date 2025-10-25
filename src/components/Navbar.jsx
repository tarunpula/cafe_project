import React, { useState } from 'react'
import { LuMenu } from 'react-icons/lu'
import logo from '../assets/logo.svg'

const links = [
  {href:'#home', label:'Home'},
  {href:'#menu', label:'Menu'},
  {href:'#about', label:'About'},
  {href:'#contact', label:'Contact'},
]

export default function Navbar(){
  const [open,setOpen] = useState(false)
  return (
    <header>
      <div className="container" style={{display:'flex', alignItems:'center', gap:16, padding:'10px 0'}}>
        <a href="#home" style={{display:'flex', alignItems:'center', gap:10}}>
          <img src={logo} alt="Cafe Italia" width="140" height="40"/>
        </a>
        <nav style={{marginLeft:'auto'}}>
          <div className="links" style={{display:'flex', gap:6}}>
            {links.map(l=> <a key={l.href} href={l.href}>{l.label}</a>)}
          </div>
        </nav>
        <button className="pill" onClick={()=>setOpen(!open)} aria-label="Toggle menu" style={{marginLeft:12, display:'none'}}>
          <LuMenu/> Menu
        </button>
      </div>
    </header>
  )
}
