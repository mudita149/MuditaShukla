import { useEffect, useMemo, useRef } from 'react';
import type { Track } from '../data/tracks';
import styles from './MusicScatter.module.css';

/** Deterministic pseudo-random generator so the scatter is stable across
 * re-renders instead of reshuffling every time React re-renders this. */
function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

/** Places `n` tiles into a jittered grid — each tile stays inside its own
 * cell (with a little rotation + offset for the "scattered" feel), so tile
 * count can grow without tiles overlapping each other. */
function generateLayout(n: number) {
  const cols = Math.max(1, Math.ceil(Math.sqrt(n * 2.4)));
  const rows = Math.ceil(n / cols);
  const cellW = 100 / cols;
  const cellH = 100 / rows;
  const rand = seededRandom(42);
  const positions: { l: number; t: number; r: number }[] = [];
  for (let i = 0; i < n; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const jitterX = (rand() - 0.5) * cellW * 0.35;
    const jitterY = (rand() - 0.5) * cellH * 0.35;
    const l = col * cellW + cellW * 0.22 + jitterX;
    const t = row * cellH + cellH * 0.18 + jitterY;
    const r = (rand() - 0.5) * 16;
    positions.push({
      l: Math.min(90, Math.max(2, l)),
      t: Math.min(84, Math.max(3, t)),
      r,
    });
  }
  return positions;
}

export default function MusicScatter({
  tracks,
  activeIndex,
  onSelect,
}: {
  tracks: Track[];
  activeIndex: number;
  onSelect: (i: number) => void;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const layout = useMemo(() => generateLayout(tracks.length), [tracks.length]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const isNarrow = window.matchMedia('(max-width: 760px)').matches;
    if (isNarrow) return;

    function onMove(e: MouseEvent) {
      const rect = wrap!.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      tileRefs.current.forEach((el) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const cx = r.left - rect.left + r.width / 2;
        const cy = r.top - rect.top + r.height / 2;
        const d = Math.hypot(mx - cx, my - cy);
        el.classList.toggle(styles.near, d < 130);
        el.classList.toggle(styles.far, d >= 260);
      });
    }
    function onLeave() {
      tileRefs.current.forEach((el) => {
        el?.classList.remove(styles.near);
        el?.classList.remove(styles.far);
      });
    }
    wrap.addEventListener('mousemove', onMove);
    wrap.addEventListener('mouseleave', onLeave);
    return () => {
      wrap.removeEventListener('mousemove', onMove);
      wrap.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div ref={wrapRef} className={styles.wrap}>
      <span className={styles.hint}>Move your cursor to explore</span>
      {tracks.map((t, i) => {
        const pos = layout[i];
        return (
          <button
            key={t.title + t.artist}
            ref={(el) => {
              tileRefs.current[i] = el;
            }}
            className={`${styles.tile} ${i === activeIndex ? styles.active : ''}`}
            style={{ left: `${pos.l}%`, top: `${pos.t}%`, transform: `rotate(${pos.r}deg)` }}
            onClick={() => onSelect(i)}
            aria-label={`Play ${t.title} by ${t.artist}`}
          >
            <img src={t.artwork} alt="" loading="lazy" width={104} height={104} />
            <span className={styles.cap}>
              <b>{t.title}</b>
              <i>{t.artist}</i>
            </span>
          </button>
        );
      })}
    </div>
  );
}
