import React, { useEffect, useRef } from 'react'
import styles from './Hero.module.css'

function GlitchText({ text }) {
  return (
    <span className={styles.glitch} data-text={text} aria-label={text}>
      {text}
    </span>
  )
}

export default function Hero() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId
    let particles = []

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 1.5 + 0.3,
        alpha: Math.random() * 0.5 + 0.1,
      })
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach(p => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(0, 245, 200, ${p.alpha})`
        ctx.fill()
      })

      particles.forEach((p, i) => {
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]
          const dx = p.x - q.x
          const dy = p.y - q.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.strokeStyle = `rgba(0, 245, 200, ${0.08 * (1 - dist / 120)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      })

      animId = requestAnimationFrame(draw)
    }

    draw()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <section id="hero" className={`${styles.hero} grid-bg`}>
      <canvas ref={canvasRef} className={styles.canvas} />

      <div className={`container ${styles.content}`}>
        <div className={styles.badge}>
          <span className={styles.badgeDot}></span>
          <span className={styles.badgeText}>SYSTEM ONLINE — 2025</span>
        </div>

        <h1 className={styles.heading}>
          THE FUTURE<br />
          IS <GlitchText text="COMING" />
        </h1>

        <p className={styles.sub}>
          Next-generation technology engineered for those who refuse<br />
          to wait for tomorrow. The paradigm shift starts now.
        </p>

        <div className={styles.actions}>
          <a href="#features" className={styles.btnPrimary}>
            Explore Technology
          </a>
          <a href="#technology" className={styles.btnSecondary}>
            <span className={styles.playIcon}>▷</span> Watch Demo
          </a>
        </div>

        <div className={styles.stats}>
          {[
            { value: '99.9%', label: 'Uptime' },
            { value: '<2ms', label: 'Latency' },
            { value: '10M+', label: 'Requests/sec' },
            { value: '256-bit', label: 'Encryption' },
          ].map(s => (
            <div key={s.label} className={styles.stat}>
              <span className={styles.statVal}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.scrollHint}>
        <span className={styles.scrollLine}></span>
        <span className={styles.scrollText}>SCROLL</span>
      </div>
    </section>
  )
}
