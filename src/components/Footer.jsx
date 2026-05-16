import React from 'react'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.left}>
          <span className={styles.logo}>△ PHOE.HTAUNG</span>
          <p className={styles.copy}>© 2025 Phoe Htaung. All rights reserved.</p>
        </div>
        <div className={styles.right}>
          <span className={styles.status}>
            <span className={styles.dot}></span> All systems operational
          </span>
        </div>
      </div>
    </footer>
  )
}
