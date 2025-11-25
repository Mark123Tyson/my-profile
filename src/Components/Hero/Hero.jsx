import React from 'react'
import './Hero.css'
import profile_img1 from '../../assets/profile_img1.jpg'
const Hero = () => {
  return (
    <div id='home' className='hero'>
        <img src={profile_img1} alt="" />
        <h1><span>I'm Mark Tyson</span>, frontend developer based in East Africa</h1>
        <p>I am a frontend developer from Uganda, East Africa with a 3 years experience in this aspect.</p>
    
    <div className='hero-section'>

    <div className='hero-connect'>Connect with Me</div>
    <div className='hero-resume'>My resume</div>
    </div>
    </div>

  )
}

export default Hero