import { Volume2, VolumeX } from 'lucide-react';
import { site } from '../data/site';
import { usePlayer } from '../context/PlayerContext';
import styles from './Nav.module.css';

const LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#about', label: 'About' },
  { href: '#music', label: 'Music' },
  { href: '#contact', label: 'Contact' },
];

export default function Nav() {
  const { isPlaying, togglePlay, track } = usePlayer();

  return (
    <nav className={styles.nav} aria-label="Primary">
      <a href="#hero" className={styles.logo} aria-label={`${site.name}, back to top`}>
        MS
      </a>
      <button
        type="button"
        className={styles.soundBtn}
        onClick={togglePlay}
        aria-label={isPlaying ? `Mute music (playing ${track.title})` : 'Play background music'}
        aria-pressed={isPlaying}
        title={isPlaying ? `Playing: ${track.title} — click to mute` : 'Play background music'}
      >
        {isPlaying ? (
          <Volume2 size={14} strokeWidth={2.25} aria-hidden="true" />
        ) : (
          <VolumeX size={14} strokeWidth={2.25} aria-hidden="true" />
        )}
      </button>
      {LINKS.map((l) => (
        <a key={l.href} href={l.href}>
          {l.label}
        </a>
      ))}
      <a href={site.resumeUrl} className={styles.cta} target="_blank" rel="noreferrer">
        Résumé
      </a>
    </nav>
  );
}
