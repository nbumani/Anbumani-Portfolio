import { Award } from 'lucide-react'
import SectionHead from './SectionHead.jsx'
import { certifications } from '../data/site.js'

export default function Certifications() {
  return (
    <section id="certifications" className="section alt">
      <div className="container">
        <SectionHead title="Certifications" />
        <div className="cert-grid">
          {certifications.map((c, i) => (
            <article key={c.title} className="cert glass reveal" style={{ '--d': `${i * 80}ms` }}>
              <Award size={26} />
              <div><h3>{c.title}</h3><p>{c.issuer}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
