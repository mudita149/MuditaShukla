import { Pause, Play, SkipBack, SkipForward } from 'lucide-react';
import { tracks } from '../data/tracks';
import MusicScatter from '../components/MusicScatter';
import { useReveal } from '../hooks/useReveal';
import { usePlayer } from '../context/PlayerContext';
import styles from './Music.module.css';

function formatTime(sec: number) {
  if (!Number.isFinite(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function Music() {
  const headerRef = useReveal<HTMLDivElement>();
  const playerRef = useReveal<HTMLDivElement>();
  const { activeIndex, isPlaying, progress, duration, track, selectTrack, togglePlay, next, prev, seekTo } =
    usePlayer();

  return (
    <section id="music" className={styles.music}>
      <div className="container">
        <div ref={headerRef} className={`${styles.header} reveal`}>
          <h2 className={styles.title}>Music I might be listening to</h2>
        </div>

        <MusicScatter tracks={tracks} activeIndex={activeIndex} onSelect={selectTrack} />

        <div ref={playerRef} className={`${styles.player} reveal`}>
          <div className={styles.coverArt}>
            <img src={track.artwork} alt="" width={56} height={56} />
          </div>
          <div className={styles.info}>
            <p className={styles.trackTitle}>{track.title}</p>
            <p className={styles.trackArtist}>{track.artist}</p>
            <div
              className={styles.progressTrack}
              role="slider"
              aria-label="Playback progress"
              aria-valuemin={0}
              aria-valuemax={duration}
              aria-valuenow={progress}
              tabIndex={0}
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const pct = (e.clientX - rect.left) / rect.width;
                seekTo(pct * duration);
              }}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') seekTo(Math.min(duration, progress + 5));
                else if (e.key === 'ArrowLeft') seekTo(Math.max(0, progress - 5));
                else return;
                e.preventDefault();
              }}
            >
              <div className={styles.progressBar} style={{ width: `${(progress / duration) * 100}%` }} />
            </div>
            <div className={styles.times}>
              <span>{formatTime(progress)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>
          <div className={styles.controls}>
            <button className={styles.btn} onClick={prev} aria-label="Previous track">
              <SkipBack size={16} strokeWidth={2.25} />
            </button>
            <button
              className={`${styles.btn} ${styles.play}`}
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause size={16} strokeWidth={2.25} /> : <Play size={16} strokeWidth={2.25} />}
            </button>
            <button className={styles.btn} onClick={next} aria-label="Next track">
              <SkipForward size={16} strokeWidth={2.25} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
