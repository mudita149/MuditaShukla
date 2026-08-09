import { projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import { useReveal } from '../hooks/useReveal';
import styles from './Work.module.css';

export default function Work() {
  const headerRef = useReveal<HTMLDivElement>();

  return (
    <section id="work" className={styles.work}>
      <div className="container">
        <div ref={headerRef} className={`${styles.header} reveal`}>
          <p className="eyebrow">Work</p>
          <h2 className={styles.title}>Projects</h2>
        </div>
        <div className={styles.list}>
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} reverse={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
