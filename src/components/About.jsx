import { GraduationCap, Briefcase, Sparkles } from 'lucide-react'
import SectionHead from './SectionHead.jsx'
import { site } from '../data/site.js'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <SectionHead title="About me" />
        <div className="reveal">
          <p className="lede">{site.summary}</p>
          <ul className="facts">
            <li className="glass"><GraduationCap size={20} /><span>B.E. CSE, 2026</span></li>
            <li className="glass"><Briefcase size={20} /><span>AI internship, 2026</span></li>
            <li className="glass"><Sparkles size={20} /><span>Python, Java, React</span></li>
          </ul>
        </div>
      </div>
    </section>
  )
}
