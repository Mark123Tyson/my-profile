import React from 'react'
import './Research.css'
import theme_pattern from '../../assets/theme_pattern.svg'

const whatIDo = [
  'Quantitative and qualitative data analysis',
  'Survey and interview support, including field data collection',
  'Literature searches and summaries',
  'Presentation slides for talks and reports',
  'Editing, proofreading and formatting of research documents',
  'Transcription and typing',
]


const Research = () => {
  return (
    <div id='research' className='research'>
      <div className="research-title">
        <h1>Research & Analysis</h1>
        <img src={theme_pattern} alt="" />
      </div>

      <div className="research-intro">
        <p>Besides building websites, I support students, lecturers and research teams with research and analysis work:</p>
        <ul>
          {whatIDo.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>


      <p className="research-note">See my research roles under <a href="#experience">Experience</a>. Other work is listed in my CV.</p>
    </div>
  )
}

export default Research
