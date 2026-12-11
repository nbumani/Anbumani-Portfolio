import { GraduationCap } from 'lucide-react'
import SectionHead from './SectionHead.jsx'
import { education } from '../data/site.js'

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHead title="Education" />
        <div className="edu glass reveal">
          <div className="skill-icon"><GraduationCap size={24} /></div>
          <div>
            <h3>{education.degree}</h3>
            <p className="company">{education.school}</p>
            <p className="period">{education.years}</p>
          </div>
          <div className="cgpa"><strong>{education.cgpa}</strong><span>CGPA</span></div>
        </div>
      </div>
    </section>
  )
}
