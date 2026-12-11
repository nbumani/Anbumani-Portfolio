import SectionHead from './SectionHead.jsx'
import { experience } from '../data/site.js'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHead title="Experience" />
        <ol className="timeline">
          {experience.map((e) => (
            <li key={e.company} className="tl-item reveal">
              <span className="tl-dot" />
              <div className="glass tl-card">
                <p className="period">{e.period}</p>
                <h3>{e.role}</h3>
                <p className="company">{e.company}</p>
                <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
