import { Github, Linkedin, Mail } from 'lucide-react';
import { site } from '../data/site';
import { useReveal } from '../hooks/useReveal';
import styles from './Contact.module.css';

export default function Contact() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id="contact" className={styles.contact}>
      <div className="container">
        <div ref={ref} className={`${styles.inner} reveal`}>
          <p className="eyebrow">Get in touch</p>
          <h2 className={styles.title}>Let's talk</h2>
          <a href={`mailto:${site.email}`} className={styles.emailLink}>
            {site.email}
          </a>
          <div className={styles.row}>
            <a href={`mailto:${site.email}`} className={styles.linkItem}>
              <Mail size={16} strokeWidth={2.25} aria-hidden="true" /> Email
            </a>
            <a href={site.linkedin} target="_blank" rel="noreferrer" className={styles.linkItem}>
              <Linkedin size={16} strokeWidth={2.25} aria-hidden="true" /> LinkedIn
            </a>
            <a href={site.github} target="_blank" rel="noreferrer" className={styles.linkItem}>
              <Github size={16} strokeWidth={2.25} aria-hidden="true" /> GitHub
            </a>
            <a href={site.leetcode} target="_blank" rel="noreferrer" className={styles.linkItem}>
              LeetCode
            </a>
          </div>
        </div>
      </div>
      <footer className={styles.footer}>
        <p>
          {site.name} · {new Date().getFullYear()}
        </p>
      </footer>
    </section>
  );
}
