import React from 'react'
import './Hero.css'
import AnchorLink from 'react-anchor-link-smooth-scroll'
import profile_img1 from '../../assets/profile_img1.jpg'
import mywork_data from '../../assets/mywork_data'

const Hero = () => {
  return (
    <section id='home' className='hero'>
      <div className='hero-bg' style={{ backgroundImage: `url(${profile_img1})` }} aria-hidden="true"></div>
      <div className='hero-shade' aria-hidden="true"></div>

      <div className='hero-content'>
        <p className='hero-eyebrow'>Kampala · Uganda</p>
        <h1 className='hero-name'>Mark <em>Tyson</em></h1>
        <p className='hero-role'>Research &amp; Analysis <span>◆</span> Web Developer</p>
        <p className='hero-lead'>I support students, lecturers and research teams with data analysis, interviews and editing, and I build clean, mobile-friendly websites with React for academics, artists and small businesses.</p>

        <div className='hero-actions'>
          <AnchorLink className='btn btn-gold' offset={80} href='#work'>See My Work</AnchorLink>
          <AnchorLink className='btn btn-outline' offset={80} href='#contact'>Get in Touch</AnchorLink>
        </div>

        <AnchorLink className='hero-strip' offset={80} href='#work' aria-label="Selected work">
          {mywork_data.map((w) => (
            <img key={w.w_no} src={w.w_img} alt="" />
          ))}
        </AnchorLink>
      </div>

      <div className='hero-scroll' aria-hidden="true"><span></span></div>
    </section>
  )
}

export default Hero
