import React from 'react'
import './Hero.css'
import AnchorLink from 'react-anchor-link-smooth-scroll'
import profile_img1 from '../../assets/profile_img1.jpg'

const Hero = () => {
  return (
    <div id='home' className='hero'>
      <img src={profile_img1} alt="Mark Tyson Wambette" />
      <h1><span>I'm Mark Tyson,</span> a web developer in Kampala, Uganda</h1>
      <p>I build clean, mobile-friendly websites with React for academics, artists and small businesses, from the first design to a live site on the web.</p>

      <div className='hero-section'>
        <AnchorLink className='anchor-link hero-connect' offset={50} href='#contact'>Connect with Me</AnchorLink>
        <AnchorLink className='anchor-link hero-resume' offset={50} href='#work'>See My Work</AnchorLink>
      </div>
    </div>
  )
}

export default Hero
