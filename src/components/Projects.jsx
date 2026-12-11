import { ExternalLink, Github, Clock } from 'lucide-react'
import SectionHead from './SectionHead.jsx'
import { projects } from '../data/projects.js'

function Preview({ p }) {
  if (p.image) return <img src={p.image} alt={`${p.name} screenshot`} loading="lazy" />
  return (
    <div className="mock" aria-hidden="true">
      <div className="mock-bar"><i /><i /><i /></div>
      <div className="mock-body"><b>{p.name}</b><span /><span /><span className="short" /></div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section alt">
      <div className="container">
        <SectionHead title="Projects" lead="Selected work. Select a card to open the live site." />
        <div className="project-grid">
          {projects.map((p, i) => (
            <article key={p.id} className="project glass reveal" style={{ '--d': `${i * 80}ms` }} data-hover>
              <div className="project-preview">
                <Preview p={p} />
              </div>
              <div className="project-body">
                <p className="category">{p.category}</p>
                <h3>
                  {p.live
                    ? <a className="card-link" href={p.live} target="_blank" rel="noopener noreferrer">{p.name}<span className="sr-only"> (opens in a new tab)</span></a>
                    : p.name}
                </h3>
                <ul>{p.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                {p.tech.length > 0 && <div className="tags">{p.tech.map((t) => <span key={t}>{t}</span>)}</div>}
                <div className="project-actions">
                  {p.live ? (
                    <a className="btn primary sm" href={p.live} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} /> Live Demo</a>
                  ) : (
                    <button className="btn ghost sm" disabled title="Add the URL in src/data/projects.js"><Clock size={16} /> Link coming soon</button>
                  )}
                  <a className="btn ghost sm" href={p.githubUrl} target="_blank" rel="noopener noreferrer" title={p.githubIsRepo ? 'Source code' : 'Opens my GitHub profile'}>
                    <Github size={16} /> GitHub
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
