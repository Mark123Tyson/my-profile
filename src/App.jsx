import React, { useEffect } from 'react'

import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'
import About from './Components/About/About'
import Experience from './Components/Experience/Experience'
import Services from './Components/Services/Services'
import Research from './Components/Research/Research'
import Mywork from './Components/Mywork/Mywork'
import Contact from './Components/Contact/Contact'
import Footer from './Components/Footer/Footer'
import './theme.css'


const App = () => {
  // Fade sections in as they scroll into view
  useEffect(() => {
    const sections = document.querySelectorAll('#about, #research, #experience, #services, #work, #contact')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    sections.forEach((el) => el.classList.add('reveal'))
    const io = new IntersectionObserver((items) => {
      items.forEach((it) => {
        if (it.isIntersecting) {
          it.target.classList.add('visible')
          io.unobserve(it.target)
        }
      })
    }, { threshold: 0.08 })
    sections.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Research />
      <Experience />
      <Services />
      <Mywork />
      <Contact />
      <Footer />

    </div>
  )
}

export default App  