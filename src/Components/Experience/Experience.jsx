import React from 'react'
import './Experience.css'
import theme_pattern from '../../assets/theme_pattern.svg'

// Leave `when` empty ('') to hide the date on an entry.
const entries = [
  {
    when: '2025 – present',
    title: 'Freelance Research & Data Analyst',
    who: 'Self-employed, Kampala and remote',
    context: 'Research and data analysis support for postgraduate researchers in Uganda and abroad.',
    points: [
      'Qualitative data analysis for a postgraduate study at the University of Massachusetts Boston: data cleaning, NVivo coding and a findings compendium',
      'Quantitative data analysis in SPSS for postgraduate researchers',
      'Fieldwork, interview transcription, data analysis and report editing for other postgraduate research projects',
    ],
  },
  {
    when: 'Jun 2025 – present',
    title: 'Research & Personal Assistant',
    who: 'Dr James Kintu (PhD)',
    context: 'PhD research in Global Governance and Human Security, University of Massachusetts Boston (awarded 2026): a qualitative case study of climate change, sugarcane expansion and food security in Busoga. I am named in the published dissertation.',
    points: [
      'Analysed research data',
      'Edited and proofread chapters of the dissertation',
      'Gave personal assistance alongside the research work',
    ],
    link: { label: 'Read the dissertation on ScholarWorks', href: 'https://scholarworks.umb.edu/doctoral_dissertations/1210' },
  },
  {
    when: 'Jan 2025 – present · occasional',
    title: 'Personal & Administrative Assistant (Volunteer)',
    who: 'Dr Tom Alfred Wanyakala, Lecturer in Public Policy, UMI',
    points: [
      'Prepared presentation slides',
      'Assisted with research interviews in the Greater Kampala Metropolitan Area (GKMA)',
      'Edited documents and gave general personal and administrative support',
    ],
  },
  {
    when: 'Aug 2026 – present · starting up',
    title: 'Company Secretary',
    who: 'Heron Consults Company Limited',
    context: 'A newly registered governance, public policy and development consultancy led by Dr James Kintu. The company is setting up and preparing to bid for its first consultancy assignments.',
    points: [
      'Managed company set-up: URA tax registration, statutory documents and bank account preparation',
      'Maintain company records, draft resolutions and handle filings and correspondence',
    ],
  },
  {
    when: '2025 – present',
    title: 'Freelance Web Developer',
    who: 'Self-employed, Kampala',
    points: [
      'Design and build websites for academics, artists and small businesses',
      'Host, update and fix client sites on Vercel and Netlify',
      'Selected work includes my own research platform, The Convergence Chronicles, and sites for Dr James Kintu, Dr Tom Alfred Wanyakala and Artisan Fusion (see Selected Work below)',
    ],
  },
]

const Experience = () => {
  return (
    <div id='experience' className='experience'>
      <div className="experience-title">
        <h1>My Roles</h1>
        <img src={theme_pattern} alt="" />
      </div>

      <ol className="timeline">
        {entries.map((e) => (
          <li className="timeline-item" key={e.title}>
            <span className="timeline-dot" aria-hidden="true"></span>
            {e.when && <p className="timeline-when">{e.when}</p>}
            <h2>{e.title}</h2>
            <h3>{e.who}</h3>
            {e.context && <p className="timeline-context">{e.context}</p>}
            <ul>
              {e.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            {e.link && (
              <a className="timeline-link" href={e.link.href} target="_blank" rel="noreferrer">{e.link.label} ↗</a>
            )}
          </li>
        ))}
      </ol>

      <p className="experience-note">More of my work is listed in my CV. References are available on request.</p>
    </div>
  )
}

export default Experience
