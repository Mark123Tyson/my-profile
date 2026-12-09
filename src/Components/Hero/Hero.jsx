import React from 'react'
import './Hero.css'
import AnchorLink from 'react-anchor-link-smooth-scroll'
import profile_img1 from '../../assets/profile_img1.jpg'

const Hero = () => {
  return (
    <section id='home' className='hero'>
      <div className='hero-bg' style={{ backgroundImage: `url(${profile_img1})` }} aria-hidden="true"></div>
      <div className='hero-shade' aria-hidden="true"></div>
      <div className='hero-dots' aria-hidden="true"></div>

      <div className='hero-media' aria-hidden="true">
        <span className='hero-frame'></span>
        <span className='hero-badge hero-badge-status'><i></i>Available for work</span>
        <span className='hero-badge hero-badge-role'>
          <b>Research &amp; Personal Assistant</b>
          UMass Boston PhD research
        </span>
        <span className='hero-badge hero-badge-tools'>NVivo · Excel · React</span>
        <p className='hero-quote'>“Careful research, clean websites.”</p>
      </div>

      <div className='hero-content'>
        <p className='hero-eyebrow'>Kampala · Uganda</p>
        <h1 className='hero-name'>Mark <em>Tyson</em></h1>
        <p className='hero-role'>Research &amp; Data Analysis <span>◆</span> Web Developer</p>
        <p className='hero-lead'>I support students, lecturers and research teams with data analysis, interviews and editing, and I build clean, mobile-friendly websites with React for academics, artists and small businesses.</p>

        <div className='hero-actions'>
          <AnchorLink className='btn btn-gold' offset={80} href='#research'>My Research</AnchorLink>
          <AnchorLink className='btn btn-outline' offset={80} href='#contact'>Get in Touch</AnchorLink>
        </div>

        <ul className='hero-proof'>
          <li>Named in a UMass Boston PhD dissertation</li>
          <li>NVivo · Taguette · Excel</li>
          <li>React websites</li>
        </ul>
      </div>

      <div className='hero-scroll' aria-hidden="true"><span></span></div>
    </section>
  )
}

export default Hero
