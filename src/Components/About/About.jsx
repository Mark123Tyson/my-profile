import React from 'react'
import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import profile_img1 from '../../assets/profile_img1.jpg'

const skillGroups = [
  { label: 'Web', items: ['HTML & CSS', 'JavaScript', 'React', 'React Router', 'Vite'] },
  { label: 'Tools', items: ['Git & GitHub', 'Vercel', 'Netlify', 'Firebase'] },
  { label: 'Research', items: ['Data analysis', 'Interviews & surveys', 'Editing & proofreading', 'Presentation slides'] },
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
