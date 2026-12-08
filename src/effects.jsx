import { useEffect, useRef, useState } from 'react'

/* Glowing spotlight that follows mouse and touch, plus sparkle bursts on tap/click. */
export function Spotlight() {
  const lightRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const light = lightRef.current
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const particles = []
    let raf
    let target = { x: window.innerWidth / 2, y: window.innerHeight / 3 }
    let pos = { ...target }

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const spawn = (x, y, count, speed) => {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2
        const v = Math.random() * speed
        particles.push({
          x, y,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v,
          life: 1,
          size: Math.random() * 2.5 + 1,
          hue: 190 + Math.random() * 90,
        })
      }
    }

    const onMove = (x, y, trail) => {
      target = { x, y }
      light.style.opacity = '1'
      if (trail) spawn(x, y, 2, 1.2)
    }
    const mouseMove = (e) => onMove(e.clientX, e.clientY, Math.random() < 0.35)
    const touchMove = (e) => {
      const t = e.touches[0]
      if (t) onMove(t.clientX, t.clientY, true)
    }
    const tap = (e) => {
      const p = e.touches ? e.touches[0] : e
      if (!p) return
      onMove(p.clientX, p.clientY, false)
      spawn(p.clientX, p.clientY, 28, 5)
    }

    const loop = () => {
      pos.x += (target.x - pos.x) * 0.15
      pos.y += (target.y - pos.y) * 0.15
      light.style.setProperty('--lx', `${pos.x}px`)
      light.style.setProperty('--ly', `${pos.y}px`)

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.03
        p.life -= 0.02
        if (p.life <= 0) { particles.splice(i, 1); continue }
        ctx.beginPath()
        ctx.fillStyle = `hsla(${p.hue}, 100%, 70%, ${p.life})`
        ctx.shadowBlur = 12
        ctx.shadowColor = `hsla(${p.hue}, 100%, 60%, 1)`
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2)
        ctx.fill()
      }
      raf = requestAnimationFrame(loop)
    }
    loop()

    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', mouseMove)
    window.addEventListener('touchmove', touchMove, { passive: true })
    window.addEventListener('touchstart', tap, { passive: true })
    window.addEventListener('mousedown', tap)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', mouseMove)
      window.removeEventListener('touchmove', touchMove)
      window.removeEventListener('touchstart', tap)
      window.removeEventListener('mousedown', tap)
    }
  }, [])

  return (
    <>
      <div ref={lightRef} className="spotlight" aria-hidden="true" />
      <canvas ref={canvasRef} className="sparkles" aria-hidden="true" />
    </>
  )
}

/* Glowing scroll progress bar + a light beam that sweeps down the page as you scroll. */
export function ScrollLight() {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? window.scrollY / max : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
  return (
    <>
      <div className="scroll-bar" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <div className="scroll-beam" style={{ top: `${progress * 100}%` }} aria-hidden="true" />
    </>
  )
}

/* Reveals children with a shine-sweep when they scroll into view. */
export function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div
      ref={ref}
      className={`reveal ${shown ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

/* Card whose border/surface shines where the pointer or finger touches it, with a subtle 3D tilt. */
export function ShineCard({ children, className = '', tilt = true }) {
  const ref = useRef(null)
  const update = (x, y) => {
    const el = ref.current
    const r = el.getBoundingClientRect()
    const px = x - r.left
    const py = y - r.top
    el.style.setProperty('--mx', `${px}px`)
    el.style.setProperty('--my', `${py}px`)
    if (tilt) {
      const rx = ((py / r.height) - 0.5) * -8
      const ry = ((px / r.width) - 0.5) * 8
      el.style.setProperty('--rx', `${rx}deg`)
      el.style.setProperty('--ry', `${ry}deg`)
    }
  }
  const reset = () => {
    ref.current.style.setProperty('--rx', '0deg')
    ref.current.style.setProperty('--ry', '0deg')
  }
  return (
    <div
      ref={ref}
      className={`shine-card ${className}`}
      onMouseMove={(e) => update(e.clientX, e.clientY)}
      onMouseLeave={reset}
      onTouchStart={(e) => update(e.touches[0].clientX, e.touches[0].clientY)}
      onTouchMove={(e) => update(e.touches[0].clientX, e.touches[0].clientY)}
      onTouchEnd={reset}
    >
      {children}
    </div>
  )
}

export function Typewriter({ words }) {
  const [text, setText] = useState('')
  const [i, setI] = useState(0)
  const [deleting, setDeleting] = useState(false)
  useEffect(() => {
    const word = words[i % words.length]
    let delay = deleting ? 40 : 80
    if (!deleting && text === word) delay = 1600
    else if (deleting && text === '') delay = 300
    const t = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true)
      else if (deleting && text === '') {
        setDeleting(false)
        setI((n) => n + 1)
      } else {
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1))
      }
    }, delay)
    return () => clearTimeout(t)
  }, [text, deleting, i, words])
  return (
    <span className="typewriter">
      {text}
      <span className="caret">|</span>
    </span>
  )
}
