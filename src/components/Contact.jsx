import { useState } from 'react'
import { Mail, Phone, Github, Linkedin, Send } from 'lucide-react'
import SectionHead from './SectionHead.jsx'
import { site } from '../data/site.js'

const empty = { name: '', email: '', subject: '', message: '' }

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Enter a valid email address.'
  if (v.subject.trim().length < 3) e.subject = 'Enter a subject (at least 3 characters).'
  if (v.message.trim().length < 10) e.message = 'Write a message of at least 10 characters.'
  return e
}

export default function Contact() {
  const [v, setV] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: 'idle', text: '' })

  const set = (k) => (e) => setV({ ...v, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    const errs = validate(v)
    setErrors(errs)
    if (Object.keys(errs).length) {
      setStatus({ type: 'error', text: 'Fix the highlighted fields and try again.' })
      return
    }
    if (site.formEndpoint) {
      setStatus({ type: 'sending', text: 'Sending…' })
      try {
        const res = await fetch(site.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(v),
        })
        if (!res.ok) throw new Error('bad status')
        setStatus({ type: 'success', text: 'Message sent. I will reply to your email soon.' })
        setV(empty)
      } catch {
        setStatus({ type: 'error', text: `Message could not be sent. Email me directly at ${site.email}.` })
      }
    } else {
      // No backend configured: hand the message to the visitor's email app. Nothing is claimed as sent.
      const body = `${v.message}\n\n${v.name}\n${v.email}`
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(body)}`
      setStatus({ type: 'info', text: 'Your email app should open with the message ready. Press send there to deliver it.' })
    }
  }

  const field = (k, label, props = {}) => (
    <div className={`field ${errors[k] ? 'bad' : ''}`}>
      <label htmlFor={`f-${k}`}>{label}</label>
      {k === 'message'
        ? <textarea id={`f-${k}`} rows="5" value={v[k]} onChange={set(k)} aria-invalid={Boolean(errors[k])} aria-describedby={errors[k] ? `e-${k}` : undefined} {...props} />
        : <input id={`f-${k}`} value={v[k]} onChange={set(k)} aria-invalid={Boolean(errors[k])} aria-describedby={errors[k] ? `e-${k}` : undefined} {...props} />}
      {errors[k] && <span id={`e-${k}`} className="err">{errors[k]}</span>}
    </div>
  )

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHead title="Let's Build Something Amazing Together." lead="Open to software developer roles and freelance projects." />
        <div className="contact-grid">
          <div className="contact-info reveal">
            <a className="glass info-row" href={`mailto:${site.email}`}><Mail size={20} /><span>{site.email}</span></a>
            <a className="glass info-row" href={`tel:${site.phone.replace(/\s/g, '')}`}><Phone size={20} /><span>{site.phone}</span></a>
            <a className="glass info-row" href={site.github} target="_blank" rel="noopener noreferrer"><Github size={20} /><span>github.com/nbumani</span></a>
            <a className="glass info-row" href={site.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={20} /><span>LinkedIn profile</span></a>
          </div>
          <form className="glass form reveal" onSubmit={submit} noValidate>
            {field('name', 'Name', { autoComplete: 'name' })}
            {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
            {field('subject', 'Subject')}
            {field('message', 'Message')}
            <button className="btn primary" type="submit" disabled={status.type === 'sending'}><Send size={18} /> Send Message</button>
            <p className={`form-status ${status.type}`} role="status" aria-live="polite">{status.text}</p>
          </form>
        </div>
      </div>
    </section>
  )
}
