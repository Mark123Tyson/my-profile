import React from 'react'
import './Experience.css'
import theme_pattern from '../../assets/theme_pattern.svg'

// Leave `when` empty ('') to hide the date on an entry.
const entries = [
  {
    when: '2025 – present',
    title: 'Freelance Web Developer',
    who: 'Self-employed, Kampala',
    points: [
      "Designed and built profile websites for Dr James Kintu and Dr Tom Alfred Wanyakala",
      "Built Artisan Fusion, an online gallery and shop for Anne's handmade art",
      'Built a studio website for EOS Limitless Pictures, now kept as a sample',
      'Host and update client sites on Vercel and Netlify',
    ],
  },
  {
    when: '',
    title: 'Research Assistant',
    who: 'Dr James Kintu (PhD)',
    context: 'PhD research in Global Governance and Human Security, University of Massachusetts Boston (awarded 2026): a qualitative case study of climate change, sugarcane expansion and food security in Busoga. I am named in the published dissertation.',
    points: [
      'Analysed research data',
      'Edited and proofread chapters of the dissertation',
    ],
    link: { label: 'Read the dissertation on ScholarWorks', href: 'https://scholarworks.umb.edu/doctoral_dissertations/1210' },
  },
  {
    when: '',
    title: 'Personal & Administrative Assistant (Volunteer)',
    who: 'Dr Tom Alfred Wanyakala, Lecturer in Public Policy, UMI',
    points: [
      'Prepared presentation slides',
      'Assisted with research interviews in the Greater Kampala Metropolitan Area (GKMA)',
      'Edited documents and gave general personal and administrative support',
    ],
  },
]

const Experience = () => {
  return (
    <div id='experience' className='experience'>
      <div className="experience-title">
        <h1>Experience</h1>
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

      <p className="experience-note">Other work is listed in my CV. References are available on request.</p>
    </div>
  )
}

export default Experience
