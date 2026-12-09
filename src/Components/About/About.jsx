import React from 'react'
import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import profile_img1 from '../../assets/profile_img1.jpg'

const skillGroups = [
  { label: 'Research', items: ['Qualitative & quantitative analysis', 'SPSS', 'NVivo', 'Taguette', 'Excel', 'Interviews & fieldwork', 'Transcription', 'Editing & proofreading', 'Presentation slides'] },
  { label: 'Web', items: ['HTML & CSS', 'JavaScript', 'React', 'React Router', 'Vite'] },
  { label: 'Tools', items: ['Git & GitHub', 'Vercel', 'Netlify', 'Firebase'] },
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
            <p>I'm a BSc Computer Science student, a research assistant and a freelance web developer. In research, I work freelance as a research and data analyst for postgraduate researchers and support doctoral and policy work with data analysis, interviews, presentation slides and editing.</p>
            <p>Alongside research I build websites with React and host them on Vercel and Netlify, for academics and researchers, artists and small businesses, from the first idea to a live website.</p>
          </div>

          <div className="about-skills">
            {skillGroups.map((g) => (
              <div className="about-skill-group" key={g.label}>
                <h4>{g.label}</h4>
                <div className="about-tags">
                  {g.items.map((t) => <span className="about-tag" key={t}>{t}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="about-achievements">
        <div className="about-achievement">
          <h1>Research</h1>
          <p>&amp; DATA ANALYSIS</p>
        </div>
        <hr />
        <div className="about-achievement">
          <h1>Web</h1>
          <p>DEVELOPER</p>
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
