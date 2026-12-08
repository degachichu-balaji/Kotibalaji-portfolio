import { useEffect, useState } from 'react'
import { profile, stats, skills, experience, projects, education } from './data'
import { Spotlight, ScrollLight, Reveal, ShineCard, Typewriter } from './effects'

const year = new Date().getFullYear()

function Avatar({ className = '' }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={`avatar ${className}`}>
      <div className="avatar-inner">
        {failed ? (
          <span>KB</span>
        ) : (
          <img src={profile.photo} alt={profile.name} onError={() => setFailed(true)} />
        )}
      </div>
    </div>
  )
}
const sections = ['about', 'skills', 'experience', 'projects', 'education', 'contact']

function Nav() {
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
      let current = ''
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <a href="#home" className="logo">
        <span className="logo-mark">KB</span>
        <span className="logo-text">Koti Balaji</span>
      </a>
      <button className="menu-btn" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>
      <nav className={`nav-links ${open ? 'open' : ''}`}>
        {sections.map((s) => (
          <a key={s} href={`#${s}`} className={active === s ? 'active' : ''} onClick={() => setOpen(false)}>
            {s}
          </a>
        ))}
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-orbs" aria-hidden="true">
        <span className="orb orb1" /><span className="orb orb2" /><span className="orb orb3" />
      </div>
      <Reveal>
        <Avatar className="avatar--hero" />
      </Reveal>
      <Reveal delay={50}>
        <p className="badge"><span className="pulse" /> Apprentice @ Cisco · Supply Chain</p>
      </Reveal>
      <Reveal delay={100}>
        <h1 className="hero-title">
          Hi, I'm <span className="gradient-text shimmer">{profile.shortName}</span>
        </h1>
      </Reveal>
      <Reveal delay={200}>
        <h2 className="hero-sub"><Typewriter words={profile.roles} /></h2>
      </Reveal>
      <Reveal delay={300}>
        <p className="hero-desc">
          I build scalable, secure web applications with <b>Java</b>, <b>Spring Boot</b>, <b>MySQL</b> and <b>React</b> —
          turning ideas into reliable, real-world software.
        </p>
      </Reveal>
      <Reveal delay={400}>
        <div className="hero-cta">
          <a href="#projects" className="btn btn-primary">View My Work</a>
          <a href="#contact" className="btn btn-ghost">Get In Touch</a>
        </div>
      </Reveal>
      <Reveal delay={500}>
        <div className="socials">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">LinkedIn</a>
          <a href={`mailto:${profile.email}`} aria-label="Email">Email</a>
        </div>
      </Reveal>
      <a href="#about" className="scroll-hint" aria-label="Scroll down"><span /></a>
    </section>
  )
}

function SectionTitle({ kicker, title }) {
  return (
    <Reveal className="section-title">
      <span className="kicker">{kicker}</span>
      <h2>{title}</h2>
      <div className="title-line" />
    </Reveal>
  )
}

function About() {
  return (
    <section id="about" className="section">
      <SectionTitle kicker="01 · Who I am" title="About Me" />
      <div className="about-grid">
        <Reveal>
          <ShineCard className="about-card">
            <Avatar />
            <h3>{profile.name}</h3>
            <p className="muted">{profile.role}</p>
            <ul className="info-list">
              <li>📍 {profile.location}</li>
              <li>🏢 Cisco Apprentice — Product Quality (FAQMS)</li>
              <li>🎓 B.Tech ECE · CGPA 8.22</li>
            </ul>
          </ShineCard>
        </Reveal>
        <div>
          <Reveal delay={100}>
            <p className="about-text">{profile.summary}</p>
            <p className="about-text">
              Seeking opportunities to deliver high-quality software solutions while continuously sharpening my
              technical and problem-solving skills.
            </p>
          </Reveal>
          <div className="stats">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={150 + i * 80}>
                <ShineCard className="stat">
                  <strong className="gradient-text">{s.value}</strong>
                  <span>{s.label}</span>
                </ShineCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="section">
      <SectionTitle kicker="02 · What I use" title="Technical Skills" />
      <div className="skills-grid">
        {skills.map((g, i) => (
          <Reveal key={g.title} delay={i * 60}>
            <ShineCard className="skill-card">
              <div className="skill-head">
                <span className="skill-icon">{g.icon}</span>
                <h3>{g.title}</h3>
              </div>
              <div className="chips">
                {g.items.map((it) => <span key={it} className="chip">{it}</span>)}
              </div>
            </ShineCard>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="section">
      <SectionTitle kicker="03 · Where I've worked" title="Experience" />
      <div className="timeline">
        {experience.map((e, i) => (
          <Reveal key={e.company} delay={i * 120} className="timeline-item">
            <span className={`dot ${e.current ? 'dot--live' : ''}`} />
            <ShineCard className="exp-card" tilt={false}>
              <div className="exp-head">
                <div>
                  <h3>{e.company}{e.current && <span className="live-tag">Current</span>}</h3>
                  <p className="exp-role">{e.role}</p>
                </div>
                <span className="period">{e.period}</span>
              </div>
              <ul className="points">
                {e.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
              <div className="chips">
                {e.tags.map((t) => <span key={t} className="chip chip--sm">{t}</span>)}
              </div>
            </ShineCard>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section id="projects" className="section">
      <SectionTitle kicker="04 · What I've built" title="Projects" />
      <div className="projects-grid">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 100}>
            <ShineCard className="project-card">
              <div className="project-top">
                <span className="project-emoji">{p.emoji}</span>
                {p.badge && <span className="project-badge">{p.badge}</span>}
              </div>
              <h3>{p.title}</h3>
              <ul className="points">
                {p.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
              <div className="chips">
                {p.stack.map((t) => <span key={t} className="chip chip--sm">{t}</span>)}
              </div>
            </ShineCard>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Education() {
  return (
    <section id="education" className="section">
      <SectionTitle kicker="05 · Where I learned" title="Education" />
      <div className="edu-grid">
        {education.map((e, i) => (
          <Reveal key={e.school} delay={i * 100}>
            <ShineCard className="edu-card">
              <span className="period">{e.period}</span>
              <h3>{e.school}</h3>
              <p className="muted">{e.degree}</p>
              <div className="edu-foot">
                <span>📍 {e.place}</span>
                <span className="score">{e.score}</span>
              </div>
            </ShineCard>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const send = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name}\n${form.email}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
    setTimeout(() => setSent(false), 3000)
  }
  return (
    <section id="contact" className="section contact">
      <SectionTitle kicker="06 · Say hello" title="Let's Work Together" />
      <Reveal>
        <ShineCard className="contact-card" tilt={false}>
          <p className="contact-lead">
            I'm open to full-stack developer opportunities and collaborations. Whether you have a question or just
            want to say hi, my inbox is always open!
          </p>
          <div className="contact-grid">
            <button className="contact-item" onClick={copy}>
              <span>✉️</span>
              <div><small>Email</small><b>{copied ? 'Copied to clipboard!' : profile.email}</b></div>
            </button>
            <a className="contact-item" href={`tel:${profile.phone.replace(/\s/g, '')}`}>
              <span>📞</span>
              <div><small>Phone</small><b>{profile.phone}</b></div>
            </a>
            <a className="contact-item" href={profile.linkedin} target="_blank" rel="noreferrer">
              <span>💼</span>
              <div><small>LinkedIn</small><b>koti-balaji</b></div>
            </a>
            <a className="contact-item" href={profile.github} target="_blank" rel="noreferrer">
              <span>🐙</span>
              <div><small>GitHub</small><b>degachichu-balaji</b></div>
            </a>
          </div>
          <form className="contact-form" onSubmit={send}>
            <h3>Message Me</h3>
            <div className="form-row">
              <label>
                <span>Your Name</span>
                <input name="name" type="text" placeholder="John Doe" value={form.name} onChange={onChange} required />
              </label>
              <label>
                <span>Your Email</span>
                <input name="email" type="email" placeholder="john@example.com" value={form.email} onChange={onChange} required />
              </label>
            </div>
            <label>
              <span>Message</span>
              <textarea name="message" rows="5" placeholder="Hi Balaji, I'd like to talk about..." value={form.message} onChange={onChange} required />
            </label>
            <button type="submit" className="btn btn-primary btn-lg">{sent ? 'Opening your mail app ✓' : 'Send Message 🚀'}</button>
          </form>
        </ShineCard>
      </Reveal>
    </section>
  )
}

export default function App() {
  return (
    <>
      <div className="bg-grid" aria-hidden="true" />
      <Spotlight />
      <ScrollLight />
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <footer className="footer">
        <p>Designed &amp; built by <span className="gradient-text">{profile.name}</span> · © {year}</p>
      </footer>
    </>
  )
}
