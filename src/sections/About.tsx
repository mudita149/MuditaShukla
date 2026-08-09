import { skillGroups } from '../data/skills';
import { useReveal } from '../hooks/useReveal';
import styles from './About.module.css';

export default function About() {
  const headerRef = useReveal<HTMLDivElement>();
  const skillsRef = useReveal<HTMLDivElement>();

  return (
    <section id="about" className={styles.about}>
      <div className="container">
        <div ref={headerRef} className={`${styles.header} reveal`}>
          <p className="eyebrow">About</p>
          <h2 className={styles.title}>Skills</h2>
        </div>
        <div ref={skillsRef} className={`${styles.skills} reveal`}>
          {skillGroups.map((g) => (
            <div key={g.label} className={styles.group}>
              <p className={styles.groupLabel}>{g.label}</p>
              <div className={styles.chips}>
                {g.items.map((item) => (
                  <span key={item} className="tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
