'use client';

import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <span className={styles.icon}>✓</span>
          <h1>TaskFlow</h1>
        </div>
        <p className={styles.tagline}>Organize suas tarefas com simplicidade</p>
      </div>
    </header>
  );
}
