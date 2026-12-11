import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'
import { site } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container foot-inner">
        <div>
          <strong>{site.name}</strong>
          <p>{site.title}</p>
        </div>
        <div className="socials">
          <a className="icon-btn" href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={18} /></a>
          <a className="icon-btn" href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
          <a className="icon-btn" href={`mailto:${site.email}`} aria-label="Email"><Mail size={18} /></a>
        </div>
        <p className="copy">© {new Date().getFullYear()} Anbumani P. All rights reserved.</p>
        <a className="btn ghost sm" href="#home"><ArrowUp size={16} /> Back to top</a>
      </div>
    </footer>
  )
}
