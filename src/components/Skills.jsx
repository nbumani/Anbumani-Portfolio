import { Code2, Globe, Sparkles, Palette, Layers } from 'lucide-react'
import SectionHead from './SectionHead.jsx'
import { skillGroups } from '../data/skills.js'

const iconMap = { Code2, Globe, Sparkles, Palette, Layers }

export default function Skills() {
  return (
    <section id="skills" className="section alt">
      <div className="container">
        <SectionHead title="Technical skills" lead="Tools and technologies I work with, grouped by area." />
        <div className="skill-grid">
          {skillGroups.map((g, i) => {
            const Icon = iconMap[g.icon] || Code2
            return (
              <article key={g.title} className="skill-card glass reveal" style={{ '--d': `${i * 70}ms` }}>
                <div className="skill-icon"><Icon size={22} /></div>
                <h3>{g.title}</h3>
                <ul>{g.items.map((s) => <li key={s}>{s}</li>)}</ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
