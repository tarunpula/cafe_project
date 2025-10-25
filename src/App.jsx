import React from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import MenuSection from './components/MenuSection.jsx'
import ExperienceSection from './components/ExperienceSection.jsx'
import Specials from './components/Specials.jsx'
import Highlights from './components/Highlights.jsx'
import PrivateDining from './components/PrivateDining.jsx'
import Reviews from './components/Reviews.jsx'
import Gallery from './components/Gallery.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import ScrollToMenuFab from './components/ScrollToMenuFab.jsx'

export default function App(){
  return (
    <div className="app">
      <Navbar/>
      <main>
        <Hero/>
        <MenuSection/>
        <ExperienceSection/>
        <Specials/>
        <Highlights/>
        <PrivateDining/>
        <Reviews/>
        <Gallery/>
        <Contact/>
      </main>
      <Footer/>
      <ScrollToMenuFab/>
    </div>
  )
}
