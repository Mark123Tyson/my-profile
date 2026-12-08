import React from 'react'
import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import profile_img1 from '../../assets/profile_img1.jpg'

const skills = [
  { name: 'HTML & CSS', level: '55%' },
  { name: 'JAVASCRIPT', level: '45%' },
  { name: 'REACT JS', level: '50%' },
  { name: 'GIT & GITHUB', level: '45%' },
  { name: 'VERCEL, NETLIFY & FIREBASE', level: '40%' },
  { name: 'DATA ANALYSIS & RESEARCH', level: '50%' },
]

const About = () => {
  return (
    <div id='about' className='about'>
      <div className="about-title">
        <h1>About Me</h1>
        <img src={theme_pattern} alt="" />
      </div>

      <div className="about-sections">
        <div className="about-left">
          <img src={profile_img1} alt="Mark Tyson Wambette" className='image' />
        </div>

        <div className="about-right">
          <div className="about-para">
            <p>I'm a BSc Computer Science student and a freelance web developer. I build websites with React and host them on Vercel and Netlify. I have built sites for two university lecturers and a handmade-art business, plus a photography studio site I keep as a sample.</p>
            <p>Alongside web work I do research and analysis: I have worked as a research assistant on doctoral research and as an assistant to a public-policy lecturer, analysing data, preparing slides, helping with interviews and editing documents.</p>
          </div>

          <div className="about-skills">
            {skills.map((s) => (
              <div className="about-skill" key={s.name}>
                <p>{s.name}</p>
                <hr style={{ width: s.level }} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="about-achievements">
        <div className="about-achievement">
          <h1>4</h1>
          <p>WEBSITES BUILT</p>
        </div>
        <hr />
        <div className="about-achievement">
          <h1>2</h1>
          <p>RESEARCH ASSISTANT ROLES</p>
        </div>
        <hr />
        <div className="about-achievement">
          <h1>BSc</h1>
          <p>COMPUTER SCIENCE, IN PROGRESS</p>
        </div>
      </div>
    </div>
  )
}

export default About
