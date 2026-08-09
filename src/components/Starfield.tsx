import { useEffect, useRef } from 'react';
import styles from './Starfield.module.css';

interface Star {
  x: number;
  y: number;
  r: number;
  base: number;
  phase: number;
  speed: number;
  drift: number;
  warm: boolean;
}

interface TrailPoint {
  pageY: number;
  x: number;
  r: number;
  phase: number;
  speed: number;
  base: number;
}

interface SwarmPoint {
  angle: number;
  radius: number;
  speed: number;
  r: number;
}

const TRAIL_FREQ = 0.0042;
const TRAIL_FREQ2 = 0.0113;

function pathXAt(pageY: number, centerX: number, amp: number) {
  return centerX + Math.sin(pageY * TRAIL_FREQ) * amp + Math.sin(pageY * TRAIL_FREQ2 + 1.3) * amp * 0.18;
}

/**
 * Persistent background: an ambient twinkling starfield plus a wavy trail of
 * stars that spans the whole document. A glowing cluster tracks scroll
 * position down the trail — motion is driven by scroll, never the cursor.
 */
export default function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let stars: Star[] = [];
    let trail: TrailPoint[] = [];
    let docHeight = 0;
    let rafId = 0;

    const swarm: SwarmPoint[] = Array.from({ length: 7 }, (_, i) => ({
      angle: (i / 7) * Math.PI * 2 + Math.random() * 0.5,
      radius: 10 + Math.random() * 24,
      speed: 0.55 + Math.random() * 0.55,
      r: 1 + Math.random() * 1.3,
    }));

    function makeStars() {
      const area = window.innerWidth * window.innerHeight;
      const count = Math.min(140, Math.max(60, Math.round(area / 14000)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 0.6 + Math.random() * 1.4,
        base: 0.12 + Math.random() * 0.4,
        phase: Math.random() * Math.PI * 2,
        speed: 0.4 + Math.random() * 0.8,
        drift: (Math.random() - 0.5) * 0.05,
        warm: Math.random() < 0.1,
      }));
    }

    function makeTrail() {
      docHeight = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
      const hero = document.querySelector('[data-hero]');
      const trailStartY = hero
        ? hero.getBoundingClientRect().bottom + window.scrollY - 40
        : 500;
      const centerX = window.innerWidth * 0.5;
      const amp = Math.min(240, window.innerWidth * 0.3);
      const spacing = 15;
      const bandWidth = 62;
      const starsPerRow = 5;
      const next: TrailPoint[] = [];
      for (let y = trailStartY; y < docHeight - 120; y += spacing) {
        const rowX = pathXAt(y, centerX, amp);
        for (let j = 0; j < starsPerRow; j++) {
          const perp = (Math.random() + Math.random() - 1) * bandWidth;
          const centerBias = 1 - Math.min(1, Math.abs(perp) / bandWidth);
          next.push({
            pageY: y + (Math.random() - 0.5) * 7,
            x: rowX + perp,
            r: 0.5 + Math.random() * 1.1 + centerBias * 0.5,
            phase: Math.random() * Math.PI * 2,
            speed: 0.5 + Math.random() * 0.6,
            base: (0.12 + Math.random() * 0.22) * (0.5 + centerBias * 0.7),
          });
        }
      }
      trail = next;
    }

    function resize() {
      canvas!.width = window.innerWidth;
      canvas!.height = window.innerHeight;
      makeStars();
      makeTrail();
    }

    function drawFrame(ts: number, animated: boolean) {
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);
      const t = ts * 0.001;
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      const centerX = window.innerWidth * 0.5;
      const amp = Math.min(240, window.innerWidth * 0.3);

      const headPageY = Math.min(docHeight - 80, scrollY + vh * 0.55);
      const headX = pathXAt(headPageY, centerX, amp);
      const headScreenY = headPageY - scrollY;

      stars.forEach((s) => {
        if (animated) {
          s.y += s.drift;
          if (s.y < -4) s.y = canvas!.height + 4;
          if (s.y > canvas!.height + 4) s.y = -4;
        }
        const twinkle = animated ? 0.5 + 0.5 * Math.sin(t * s.speed + s.phase) : 0.7;
        const alpha = s.base * (0.35 + 0.65 * twinkle);
        const col = s.warm ? '183,163,126' : '230,225,211';
        ctx!.beginPath();
        ctx!.fillStyle = `rgba(${col},${alpha})`;
        ctx!.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx!.fill();
      });

      const margin = 140;
      for (let i = 0; i < trail.length; i++) {
        const p = trail[i];
        const sy = p.pageY - scrollY;
        if (sy < -margin || sy > vh + margin) continue;
        const twinkle = animated ? 0.5 + 0.5 * Math.sin(t * p.speed + p.phase) : 0.7;
        const distToHead = Math.abs(p.pageY - headPageY);
        const glow = Math.max(0, 1 - distToHead / 170);
        const alpha = Math.min(1, p.base * (0.4 + 0.6 * twinkle) + glow * 0.6);
        ctx!.beginPath();
        ctx!.fillStyle = `rgba(230,225,211,${alpha})`;
        if (glow > 0.25) {
          ctx!.shadowColor = 'rgba(183,163,126,0.85)';
          ctx!.shadowBlur = 6 * glow;
        } else {
          ctx!.shadowBlur = 0;
        }
        ctx!.arc(p.x, sy, p.r * (1 + glow * 0.6), 0, Math.PI * 2);
        ctx!.fill();
      }
      ctx!.shadowBlur = 0;

      if (headScreenY > -100 && headScreenY < vh + 100) {
        const grad = ctx!.createRadialGradient(headX, headScreenY, 0, headX, headScreenY, 70);
        grad.addColorStop(0, 'rgba(183,163,126,0.32)');
        grad.addColorStop(1, 'rgba(183,163,126,0)');
        ctx!.fillStyle = grad;
        ctx!.beginPath();
        ctx!.arc(headX, headScreenY, 70, 0, Math.PI * 2);
        ctx!.fill();

        swarm.forEach((sp) => {
          const ang = sp.angle + t * sp.speed;
          const sx = headX + Math.cos(ang) * sp.radius;
          const sy2 = headScreenY + Math.sin(ang) * sp.radius * 0.55;
          ctx!.beginPath();
          ctx!.fillStyle = 'rgba(236,231,218,0.92)';
          ctx!.shadowColor = 'rgba(183,163,126,0.9)';
          ctx!.shadowBlur = 6;
          ctx!.arc(sx, sy2, sp.r, 0, Math.PI * 2);
          ctx!.fill();
        });
        ctx!.shadowBlur = 0;
      }
    }

    resize();
    const onResize = () => resize();
    window.addEventListener('resize', onResize);
    const onLoad = () => setTimeout(makeTrail, 300);
    window.addEventListener('load', onLoad);

    if (reduceMotion) {
      drawFrame(0, false);
      const onScroll = () => drawFrame(0, false);
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => {
        window.removeEventListener('resize', onResize);
        window.removeEventListener('load', onLoad);
        window.removeEventListener('scroll', onScroll);
      };
    }

    function tick(ts: number) {
      drawFrame(ts, true);
      rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('load', onLoad);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />;
}
