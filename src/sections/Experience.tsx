import { experience, competitiveStats } from '../data/experience';
import { useReveal } from '../hooks/useReveal';
import styles from './Experience.module.css';

function Row({ item }: { item: (typeof experience)[number] }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`${styles.row} reveal`}>
      <span className={styles.index}>{item.index}</span>
      <div>
        <h3 className={styles.title}>{item.title}</h3>
        <p className={styles.org}>{item.org}</p>
        <p className={styles.desc}>{item.description}</p>
      </div>
    </div>
  );
}

export default function Experience() {
  const headerRef = useReveal<HTMLDivElement>();
  const statsRef = useReveal<HTMLDivElement>();

  return (
    <section id="experience" className={styles.experience}>
      <div className="container">
        <div ref={headerRef} className={`${styles.header} reveal`}>
          <h2 className={styles.title2}>Experience</h2>
        </div>
        <div className={styles.list}>
          {experience.map((item) => (
            <Row key={item.index} item={item} />
          ))}
        </div>
        <div ref={statsRef} className={`${styles.stats} reveal`}>
          {competitiveStats.map((s) => (
            <div key={s.label} className={styles.stat}>
              <b>{s.value}</b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
