import React, { useState } from 'react'
import styles from './Contact.module.css'

export default function Contact() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) setSubmitted(true)
  }

  return (
    <section id="contact" className={`${styles.contact} grid-bg`}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.glow}></div>

        <span className={styles.eyebrow}>// ACCESS REQUEST</span>
        <h2 className={styles.title}>
          Ready for<br />what's next?
        </h2>
        <p className={styles.body}>
          Join the waitlist. Early access opens to a select group of innovators who dare to move first.
        </p>

        {submitted ? (
          <div className={styles.success}>
            <span className={styles.successIcon}>✓</span>
            <p>You're on the list. We'll be in touch.</p>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className={styles.input}
              required
            />
            <button type="submit" className={styles.btn}>
              Request Access
            </button>
          </form>
        )}

        <p className={styles.note}>No spam. No noise. Just the signal.</p>
      </div>
    </section>
  )
}
