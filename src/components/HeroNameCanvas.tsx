import { useEffect, useRef } from 'react';
import styles from './HeroNameCanvas.module.css';

interface Dust {
  sx: number;
  sy: number;
  tx: number;
  ty: number;
  delay: number;
  phase: number;
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

/** Renders `text` as particle dust that assembles itself from scattered
 * points into the letterforms on mount. Real text lives as visually-hidden
 * markup elsewhere for accessibility/SEO — this canvas is decorative. */
export default function HeroNameCanvas({ text }: { text: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const hctx = canvas.getContext('2d');
    if (!hctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let started = false;
    let rafId = 0;

    function run(cssW: number, cssHIn: number) {
      const cssH = cssHIn;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = cssW * dpr;
      canvas!.height = cssH * dpr;
      hctx!.scale(dpr, dpr);

      let fontSize = cssH * 0.86;
      const fontStack = `800 ${fontSize}px 'Clash Display', -apple-system, 'Segoe UI', sans-serif`;
      hctx!.font = fontStack;
      let tw = hctx!.measureText(text).width;
      while (tw > cssW * 0.998 && fontSize > 10) {
        fontSize -= 2;
        hctx!.font = `800 ${fontSize}px 'Clash Display', -apple-system, 'Segoe UI', sans-serif`;
        tw = hctx!.measureText(text).width;
      }
      hctx!.textAlign = 'left';
      hctx!.textBaseline = 'alphabetic';
      hctx!.fillStyle = '#fff';
      // Left-leaning rather than dead-centered, but not flush to the edge —
      // splits whatever slack remains between left and right, weighted left.
      const startX = Math.max(0, (cssW - tw) * 0.18);
      const baseY = cssH * 0.68;
      hctx!.fillText(text, startX, baseY);

      // getImageData ignores ctx.scale() and always reads the raw device-pixel
      // buffer — sample in device-pixel space and divide back down, or a
      // dpr>1 screen only reads a cropped corner of the text.
      const img = hctx!.getImageData(0, 0, canvas!.width, canvas!.height).data;
      hctx!.clearRect(0, 0, cssW, cssH);
      const targets: { x: number; y: number }[] = [];
      const gapDevice = 1.7 * dpr;
      for (let y = 0; y < canvas!.height; y += gapDevice) {
        for (let x = 0; x < canvas!.width; x += gapDevice) {
          const idx = (Math.floor(y) * canvas!.width + Math.floor(x)) * 4 + 3;
          if (img[idx] > 140) targets.push({ x: x / dpr, y: y / dpr });
        }
      }
      const maxParticles = 1500;
      let sample = targets;
      if (targets.length > maxParticles) {
        sample = [];
        const stride = targets.length / maxParticles;
        for (let i = 0; i < maxParticles; i++) sample.push(targets[Math.floor(i * stride)]);
      }

      const dust: Dust[] = sample.map((pt) => ({
        sx: Math.random() * cssW,
        sy: Math.random() * cssH + (Math.random() < 0.5 ? -cssH * 0.6 : cssH * 0.6),
        tx: pt.x,
        ty: pt.y,
        delay: Math.random() * 260,
        phase: Math.random() * Math.PI * 2,
      }));

      if (reduceMotion) {
        hctx!.fillStyle = 'rgba(230,225,211,0.9)';
        dust.forEach((p) => {
          hctx!.beginPath();
          hctx!.arc(p.tx, p.ty, 1.35, 0, Math.PI * 2);
          hctx!.fill();
        });
        return;
      }

      const start = performance.now();
      const duration = 1500;
      function frame(now: number) {
        const elapsed = now - start;
        hctx!.clearRect(0, 0, cssW, cssH);
        dust.forEach((p) => {
          const local = Math.max(0, Math.min(1, (elapsed - p.delay) / duration));
          const eased = easeOutCubic(local);
          let x = p.sx + (p.tx - p.sx) * eased;
          let y = p.sy + (p.ty - p.sy) * eased;
          let alpha = 0.85;
          if (local >= 1) {
            const settleT = now * 0.001 + p.phase;
            x = p.tx + Math.sin(settleT * 1.3) * 0.22;
            y = p.ty + Math.cos(settleT * 1.1) * 0.22;
            alpha = 0.82 + 0.18 * Math.sin(settleT * 2);
          }
          hctx!.beginPath();
          hctx!.fillStyle = `rgba(230,225,211,${alpha})`;
          hctx!.arc(x, y, 1.35, 0, Math.PI * 2);
          hctx!.fill();
        });
        rafId = requestAnimationFrame(frame);
      }
      rafId = requestAnimationFrame(frame);
    }

    // Grid/flex layout can settle a frame or two after mount, and this
    // canvas's width feeds directly into particle-target sampling —
    // measuring too early silently produces a tiny, cropped name.
    const ro = new ResizeObserver((entries) => {
      if (started) return;
      const w = entries[0].contentRect.width;
      if (w > 80) {
        started = true;
        const h = parseFloat(getComputedStyle(canvas!).height) || entries[0].contentRect.height || 180;
        run(w, h);
        ro.disconnect();
      }
    });
    ro.observe(canvas);

    return () => {
      ro.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [text]);

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />;
}
