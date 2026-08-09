import HeroNameCanvas from '../components/HeroNameCanvas';
import { site } from '../data/site';
import profile from '../assets/profile.jpg';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id="hero" data-hero className={styles.hero}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.text}>
            <h1 className="sr-only">{site.name}</h1>
            <HeroNameCanvas text={site.name.toUpperCase()} />
            <p className={styles.bio}>{site.bio}</p>
            <div className={styles.meta}>
              <div>
                <span className={styles.k}>Status</span>
                <span className={styles.v}>{site.status}</span>
              </div>
              <div>
                <span className={styles.k}>College</span>
                <span className={styles.v}>{site.college}</span>
              </div>
              <div>
                <span className={styles.k}>Focus</span>
                <span className={styles.v}>{site.focus}</span>
              </div>
            </div>
            <div className={styles.actions}>
              <a href={site.resumeUrl} target="_blank" rel="noreferrer" className={styles.primaryBtn}>
                View résumé
              </a>
              <a href="#work" className={styles.secondaryBtn}>
                See the work ↓
              </a>
            </div>
          </div>
          <div className={styles.photoWrap}>
            <img src={profile} alt={site.name} width={1000} height={1333} />
          </div>
        </div>
      </div>
      <span className={styles.scrollHint} aria-hidden="true">
        Scroll
      </span>
    </section>
  );
}
