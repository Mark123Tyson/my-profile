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

const roles = [
  {
    title: 'Research Assistant',
    who: 'Dr James Kintu (PhD)',
    context: "PhD research in Global Governance and Human Security at the University of Massachusetts Boston (awarded 2026): a qualitative case study of climate change, sugarcane expansion and food security in Busoga, drawing on key informant interviews and focus groups. I am named in the published dissertation.",
    link: { label: 'Read the dissertation on ScholarWorks', href: 'https://scholarworks.umb.edu/doctoral_dissertations/1210' },
    duties: [
      'Analysed research data',
      'Edited and proofread chapters of the dissertation',
    ],
  },
  {
    title: 'Personal & Administrative Assistant (Volunteer)',
    who: 'Dr Tom Alfred Wanyakala, Lecturer in Public Policy, UMI',
    context: 'Day-to-day support to a public-policy lecturer and governance consultant.',
    duties: [
      'Prepared presentation slides',
      'Assisted with research interviews in the Greater Kampala Metropolitan Area (GKMA)',
      'Edited documents and gave general personal and administrative support',
    ],
  },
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

      <div className="research-roles">
        {roles.map((r) => (
          <div className="research-role" key={r.who}>
            <h2>{r.title}</h2>
            <h3>{r.who}</h3>
            <p className="research-context">{r.context}</p>
            <ul>
              {r.duties.map((d) => <li key={d}>{d}</li>)}
            </ul>
            {r.link && (
              <a className="research-link" href={r.link.href} target="_blank" rel="noreferrer">{r.link.label} ↗</a>
            )}
          </div>
        ))}
      </div>

      <p className="research-note">Other research and analysis work is listed in my CV. References are available on request.</p>
    </div>
  )
}

export default Research
