import { ArrowUpRight, Github } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import type { Project } from '../data/projects';
import styles from './ProjectCard.module.css';

export default function ProjectCard({ project, reverse }: { project: Project; reverse: boolean }) {
  const ref = useReveal<HTMLElement>();

  return (
    <article
      ref={ref}
      className={`${styles.card} reveal ${reverse ? styles.reverse : ''}`}
      data-index={project.index}
    >
      <a
        href={project.live}
        target="_blank"
        rel="noreferrer"
        className={styles.media}
        aria-label={`Open ${project.client} live`}
      >
        <img
          src={project.screenshot}
          alt={`${project.client} interface screenshot`}
          loading="lazy"
          width={1280}
          height={800}
        />
        <span className={styles.mediaOverlay}>Try it live ↗</span>
      </a>
      <div className={styles.body}>
        <p className={styles.meta}>
          <b>{project.index}</b> · {project.category}
        </p>
        <h3 className={styles.name}>{project.client}</h3>
        <p className={styles.desc}>{project.description}</p>
        {project.stats.length > 0 && (
          <div className={styles.stats}>
            {project.stats.map((s) => (
              <div key={s.label} className={styles.stat}>
                <b>{s.value}</b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        )}
        <div className={styles.tags}>
          {project.tags.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
        <div className={styles.links}>
          <a href={project.live} target="_blank" rel="noreferrer">
            Live <ArrowUpRight size={14} strokeWidth={2.25} aria-hidden="true" />
          </a>
          <a href={project.github} target="_blank" rel="noreferrer">
            GitHub <Github size={14} strokeWidth={2.25} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
