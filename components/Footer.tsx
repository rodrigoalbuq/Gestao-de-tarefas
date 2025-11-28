'use client';

import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.brand}>
            <span className={styles.logo}>✓</span>
            <span className={styles.name}>TaskFlow</span>
          </div>
          <p className={styles.description}>
            Gerenciador de tarefas simples e eficiente
          </p>
        </div>
        <div className={styles.divider}></div>
        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {currentYear} TaskFlow. Todos os direitos reservados.
          </p>
          <p className={styles.author}>
            Desenvolvido por{' '}
            <a 
              href="https://github.com/rodrigoalbuq" 
              target="_blank" 
              rel="noopener noreferrer"
              className={styles.link}
            >
              Rodrigo Albuquerque
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
