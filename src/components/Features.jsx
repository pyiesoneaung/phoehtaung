import React, { useEffect, useRef, useState } from 'react'
import styles from './Features.module.css'

const features = [
  {
    icon: '⬡',
    title: 'Quantum Processing',
    desc: 'Harness the power of next-gen compute infrastructure. Process billions of operations per second with zero latency overhead.',
    tag: 'CORE',
  },
  {
    icon: '◈',
    title: 'Neural Interface',
    desc: 'Adaptive AI layer that learns and evolves with your usage patterns, delivering hyper-personalized experiences at scale.',
    tag: 'AI',
  },
  {
    icon: '⬖',
    title: 'Distributed Mesh',
    desc: 'A self-healing, redundant network topology that ensures 99.9% uptime across 140+ global edge nodes.',
    tag: 'INFRA',
  },
  {
    icon: '◎',
    title: 'Zero-Trust Security',
    desc: 'Military-grade encryption and biometric verification at every access point. Your data is yours — always.',
    tag: 'SECURITY',
  },
  {
    icon: '⬙',
    title: 'Real-Time Analytics',
    desc: 'Sub-millisecond data pipelines surface insights the moment they matter, not hours later in a dashboard.',
    tag: 'DATA',
  },
  {
    icon: '◫',
    title: 'Modular API',
    desc: 'Plug into the ecosystem with a single line of code. 200+ integrations. Full REST & GraphQL support.',
    tag: 'DEV',
  },
]

function FeatureCard({ feature, index }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold: 0.2 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`${styles.card} ${visible ? styles.visible : ''}`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className={styles.cardTop}>
        <span className={styles.icon}>{feature.icon}</span>
        <span className={styles.tag}>{feature.tag}</span>
      </div>
      <h3 className={styles.cardTitle}>{feature.title}</h3>
      <p className={styles.cardDesc}>{feature.desc}</p>
      <div className={styles.cardLine}></div>
    </div>
  )
}

export default function Features() {
  return (
    <section id="features" className={`section ${styles.features}`}>
      <div className="container">
        <div className={styles.header}>
          <span className={styles.eyebrow}>// CAPABILITIES</span>
          <h2 className={styles.title}>Built for the impossible</h2>
          <p className={styles.subtitle}>
            Every feature engineered to the extreme — because good enough never changed anything.
          </p>
        </div>

        <div className={styles.grid}>
          {features.map((f, i) => (
            <FeatureCard key={f.title} feature={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
