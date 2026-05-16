import React, { useEffect, useRef, useState } from 'react'
import styles from './Technology.module.css'

const techStack = [
  { label: 'Processing Speed', value: 97 },
  { label: 'Security Rating', value: 99 },
  { label: 'Uptime Reliability', value: 99.9 },
  { label: 'Data Efficiency', value: 91 },
]

function ProgressBar({ item, visible }) {
  return (
    <div className={styles.barWrap}>
      <div className={styles.barTop}>
        <span className={styles.barLabel}>{item.label}</span>
        <span className={styles.barVal}>{item.value}%</span>
      </div>
      <div className={styles.barTrack}>
        <div
          className={styles.barFill}
          style={{ width: visible ? `${item.value}%` : '0%' }}
        ></div>
      </div>
    </div>
  )
}

export default function Technology() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold: 0.3 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="technology" className={`section ${styles.tech}`}>
      <div className="container">
        <div className={styles.layout} ref={ref}>
          <div className={styles.left}>
            <span className={styles.eyebrow}>// TECHNOLOGY</span>
            <h2 className={styles.title}>
              Engineered at the<br />
              edge of possibility
            </h2>
            <p className={styles.body}>
              We didn't build on existing infrastructure — we reimagined it from the silicon up.
              Our proprietary stack eliminates the compromises that hold everyone else back.
            </p>
            <p className={styles.body}>
              Every component is purpose-built for extreme performance, running on a distributed
              architecture that scales to meet demand before demand arrives.
            </p>
            <div className={styles.terminalBlock}>
              <div className={styles.termBar}>
                <span></span><span></span><span></span>
                <span className={styles.termTitle}>system.status</span>
              </div>
              <pre className={styles.term}>{`> initializing core systems...
> quantum mesh: ONLINE
> neural layer: ACTIVE
> encryption: AES-256 ✓
> status: ALL SYSTEMS GO`}</pre>
            </div>
          </div>

          <div className={styles.right}>
            <div className={styles.metricsCard}>
              <h3 className={styles.metricsTitle}>Performance Metrics</h3>
              <div className={styles.bars}>
                {techStack.map(item => (
                  <ProgressBar key={item.label} item={item} visible={visible} />
                ))}
              </div>
            </div>

            <div className={styles.hexGrid}>
              {['AI', 'ML', 'API', 'CDN', 'DB', 'VPN', 'SDK', 'CLI', 'IoT'].map(t => (
                <div key={t} className={styles.hex}>{t}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
