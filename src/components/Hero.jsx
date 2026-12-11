import { useEffect, useState } from 'react'
import { Download, FolderGit2, Github, Linkedin, MapPin } from 'lucide-react'
import { site } from '../data/site.js'
import photo from '../assets/profile.png'

function Typed({ words, run }) {
  const [text, setText] = useState(words[0])
  useEffect(() => {
    if (!run || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let w = 0, i = 0, del = false, t
    const tick = () => {
      const word = words[w]
      i += del ? -1 : 1
      setText(word.slice(0, i))
      let delay = del ? 45 : 85
      if (!del && i === word.length) { del = true; delay = 1400 }
      else if (del && i === 0) { del = false; w = (w + 1) % words.length; delay = 300 }
      t = setTimeout(tick, delay)
    }
    i = 0; setText(''); t = setTimeout(tick, 200)
    return () => clearTimeout(t)
  }, [run, words])
  return <span className="typed" aria-hidden="true">{text}<i className="caret" /></span>
}

export default function Hero({ ready }) {
  const [note, setNote] = useState('')

  // Only download when the PDF really exists, otherwise explain instead of saving a broken file.
  const downloadResume = async () => {
    setNote('')
    try {
      const res = await fetch(site.resume, { method: 'HEAD' })
      const type = res.headers.get('content-type') || ''
      if (!res.ok || !type.includes('pdf')) throw new Error('missing')
      const a = document.createElement('a')
      a.href = site.resume
      a.download = 'Anbumani_P_Resume.pdf'
      document.body.appendChild(a); a.click(); a.remove()
    } catch {
      setNote('Resume PDF is not uploaded yet. Add it at public/resume/Anbumani_P_Resume.pdf.')
    }
  }

  return (
    <section id="home" className="hero">
      <div className="orb orb-a" /><div className="orb orb-b" />
      <div className={`container hero-grid ${ready ? 'go' : ''}`}>
        <div className="hero-copy">
          <p className="hello"><MapPin size={15} /> {site.location}</p>
          <h1 className="name">ANBUMANI P.</h1>
          <h2 className="headline">Building Digital Experiences Through Code &amp; Creativity.</h2>
          <p className="sub">
            <span className="sr-only">{site.roles.join(' | ')}</span>
            <Typed words={site.roles} run={ready} />
          </p>
          <div className="cta-row">
            <button className="btn primary" onClick={downloadResume}><Download size={18} /> Download Resume</button>
            <a className="btn ghost" href="#projects"><FolderGit2 size={18} /> View Projects</a>
          </div>
          {note && <p className="note" role="status">{note}</p>}
          <div className="socials">
            <a className="icon-btn" href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><Github size={20} /></a>
            <a className="icon-btn" href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"><Linkedin size={20} /></a>
          </div>
        </div>
        <div className="hero-photo">
          <div className="frame">
            <div className="frame-glow" />
            <img src={photo} alt="Portrait of Anbumani P" width="276" height="354" />
          </div>
          <div className="chip chip-a glass">Python · Java · React</div>
          <div className="chip chip-b glass">Generative AI</div>
        </div>
      </div>
    </section>
  )
}
