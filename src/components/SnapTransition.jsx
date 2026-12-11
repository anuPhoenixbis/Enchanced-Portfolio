import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';

/**
 * Thanos Snap — page disintegration.
 *
 * The visible page is split into a grid of shards. Each shard is coloured
 * from the element that sits under it, so the dust keeps the page's own
 * colours while it breaks apart. The break sweeps from left to right, like
 * the films, and carries a cloud of ash and gold embers.
 *
 * Exit runs the same shards in reverse: they rush in and rebuild the page.
 */

const COLS = 44;
const ROWS = 26;
const ASH_COUNT = 190;
const DURATION = 1500;

const ASH = ['#d8c7a4', '#b89b6a', '#f2e6c9', '#8d7a5c', '#cbbfae', '#a89a7d', '#e8d9b0'];
const EMBERS = ['#ffcf7a', '#f6b34c', '#ffe9bb', '#c084fc', '#a78bfa', '#ffffff'];
const DARK_PAGE = ['#0b0918', '#141026', '#1c1430', '#0a0a12', '#241a3a', '#120f22'];

const pick = (list) => list[Math.floor(Math.random() * list.length)];
const rand = (min, max) => min + Math.random() * (max - min);
const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const easeIn = (t) => t * t * t;

/** Reads the page colour under a screen point so shards match the layout. */
function samplePageColor(x, y, fallback) {
  try {
    let node = document.elementFromPoint(x, y);
    while (node) {
      const bg = window.getComputedStyle(node).backgroundColor;
      if (bg && bg !== 'transparent' && bg !== 'rgba(0, 0, 0, 0)') {
        const parts = bg.match(/[\d.]+/g);
        if (parts && (parts.length < 4 || Number(parts[3]) > 0.55)) return bg;
      }
      node = node.parentElement;
    }
  } catch {
    /* elementFromPoint can fail on odd scroll states; the fallback is fine */
  }
  return fallback;
}

const SnapTransition = forwardRef(function SnapTransition(_, ref) {
  const root = useRef(null);
  const canvas = useRef(null);
  const ctx = useRef(null);
  const raf = useRef(0);
  const tl = useRef(null);

  useEffect(() => {
    const node = canvas.current;
    if (!node) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      node.width = Math.floor(window.innerWidth * dpr);
      node.height = Math.floor(window.innerHeight * dpr);
    };

    resize();
    ctx.current = node.getContext('2d');
    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  function buildShards() {
    const node = canvas.current;
    if (!node) return [];
    const w = node.width;
    const h = node.height;
    const cellW = w / COLS;
    const cellH = h / ROWS;
    const dpr = w / window.innerWidth;
    const shards = [];

    for (let row = 0; row < ROWS; row += 1) {
      for (let col = 0; col < COLS; col += 1) {
        const x = col * cellW;
        const y = row * cellH;
        const cx = x + cellW / 2;
        const cy = y + cellH / 2;
        const dx = cx - w / 2;
        const dy = cy - h / 2;
        const length = Math.hypot(dx, dy) || 1;

        const color = samplePageColor(cx / dpr, cy / dpr, '#f4f7fc');

        shards.push({
          x,
          y,
          size: cellW + 1,
          sizeY: cellH + 1,
          color,
          delay: (col / COLS) * 0.34 + Math.random() * 0.2,
          spark: Math.random() > 0.965,
          // Outward push, biased to the right/up so the dust drifts like wind.
          vx: (dx / length) * rand(50, 210) + rand(-20, 160),
          vy: (dy / length) * rand(40, 170) - rand(30, 190),
          spin: rand(-2.4, 2.4),
          alpha: rand(0.7, 1),
        });
      }
    }
    return shards;
  }

  function buildDust(count) {
    return Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: rand(1, 3.6),
      color: Math.random() > 0.72 ? pick(EMBERS) : pick(ASH),
      delay: Math.random() * 0.45,
      vx: rand(-0.12, 0.34),
      vy: rand(-0.3, 0.12),
      life: rand(0.55, 1),
    }));
  }

  function paint(phase, progress, shards, dust) {
    const node = canvas.current;
    const c = ctx.current;
    if (!node || !c) return;

    const w = node.width;
    const h = node.height;
    c.clearRect(0, 0, w, h);

    shards.forEach((shard) => {
      const t = clamp((progress - shard.delay) / (1 - shard.delay || 1), 0, 1);
      if (t <= 0) return;

      const eased = phase === 'in' ? easeIn(t) : 1 - easeOut(1 - t);
      const travel = eased * 1.35;
      const ox = shard.vx * travel;
      const oy = shard.vy * travel + 60 * eased * eased;
      const scale = 1 - eased * 0.55;
      const alpha =
        phase === 'in'
          ? shard.alpha * (1 - easeOut(t)) * (t < 0.06 ? t / 0.06 : 1)
          : shard.alpha * easeOut(t);

      c.save();
      c.globalAlpha = clamp(alpha);
      c.translate(shard.x + shard.size / 2 + ox, shard.y + shard.sizeY / 2 + oy);
      c.rotate(shard.spin * eased);
      c.fillStyle = shard.spark && eased > 0.35 ? pick(EMBERS) : shard.color;
      c.fillRect((-shard.size / 2) * scale, (-shard.sizeY / 2) * scale, shard.size * scale, shard.sizeY * scale);
      c.restore();
    });

    dust.forEach((particle) => {
      const t = clamp((progress - particle.delay) / 0.55, 0, 1);
      if (t <= 0) return;
      const eased = easeOut(t);
      const spread = (phase === 'in' ? eased : 1 - eased) * 0.5;
      const x = (particle.x + particle.vx * spread * 3) * w;
      const y = (particle.y + particle.vy * spread * 3) * h;
      const alpha = (phase === 'in' ? 1 - eased : eased) * particle.life;

      c.globalAlpha = clamp(alpha);
      c.fillStyle = particle.color;
      c.beginPath();
      c.arc(x, y, particle.size, 0, Math.PI * 2);
      c.fill();

      c.globalAlpha = clamp(alpha * 0.28);
      c.beginPath();
      c.arc(x, y, particle.size * 2.6, 0, Math.PI * 2);
      c.fill();
    });

    c.globalAlpha = 1;
  }

  function run(phase, shards, dust, onDone) {
    const start = performance.now();
    cancelAnimationFrame(raf.current);

    const frame = (now) => {
      const progress = clamp((now - start) / DURATION, 0, 1);
      paint(phase, progress, shards, dust);
      if (progress < 1) {
        raf.current = requestAnimationFrame(frame);
      } else {
        onDone?.();
      }
    };
    raf.current = requestAnimationFrame(frame);
  }

  function stop() {
    cancelAnimationFrame(raf.current);
    const node = canvas.current;
    if (node && ctx.current) ctx.current.clearRect(0, 0, node.width, node.height);
  }

  useImperativeHandle(ref, () => ({
    playIn(done) {
      const layer = root.current;
      if (!layer) return done?.();
      if (tl.current) tl.current.kill();

      const shards = buildShards();
      const dust = buildDust(ASH_COUNT);

      layer.classList.add('snap-visible');
      gsap.set(layer, { opacity: 1 });
      gsap.set('.snap-ring', { scale: 0.35, opacity: 0.75 });

      tl.current = gsap
        .timeline()
        .to('.snap-flash', { opacity: 0.9, duration: 0.07, ease: 'power4.in' })
        .to('.snap-flash', { opacity: 0, duration: 0.26, ease: 'power2.out' })
        .to('.snap-ring', { scale: 3.1, opacity: 0, duration: 1.1, ease: 'power2.out' }, 0.05)
        .call(() => run('in', shards, dust), null, 0.04)
        .to('.snap-dark', { opacity: 1, duration: 0.6, ease: 'power2.inOut' }, 0.6)
        .call(() => done(), null, 0.92)
        .to('.snap-dark', { opacity: 0, duration: 0.55, ease: 'power2.out' }, 0.98)
        .call(() => {
          stop();
          layer.classList.remove('snap-visible');
          gsap.set(layer, { opacity: 0 });
        }, null, 1.62);
    },

    playOut(done) {
      const layer = root.current;
      if (!layer) return done?.();
      if (tl.current) tl.current.kill();

      const shards = buildShards();
      const dust = buildDust(ASH_COUNT);
      // Incoming dust is dark, because it rebuilds the cinematic world.
      shards.forEach((shard) => {
        shard.color = pick(DARK_PAGE);
      });

      layer.classList.add('snap-visible');
      gsap.set(layer, { opacity: 1 });
      gsap.set('.snap-ring', { scale: 3, opacity: 0 });

      tl.current = gsap
        .timeline()
        .call(() => run('out', shards, dust), null, 0)
        .to('.snap-dark', { opacity: 1, duration: 0.3, ease: 'power2.inOut' }, 0)
        .to('.snap-dark', { opacity: 0.35, duration: 0.5, ease: 'power2.in' }, 0.45)
        .to('.snap-ring', { scale: 0.15, opacity: 0.8, duration: 0.8, ease: 'power3.in' }, 0.55)
        .call(() => done(), null, 0.9)
        .to('.snap-ring', { opacity: 0, duration: 0.4 }, 1.0)
        .to('.snap-flash', { opacity: 0.55, duration: 0.09 }, 1.02)
        .to('.snap-flash', { opacity: 0, duration: 0.3, ease: 'power2.out' }, 1.12)
        .to('.snap-dark', { opacity: 0, duration: 0.5, ease: 'power2.out' }, 0.95)
        .call(() => {
          stop();
          layer.classList.remove('snap-visible');
          gsap.set(layer, { opacity: 0 });
        }, null, 1.66);
    },
  }));

  return (
    <div ref={root} className="snap-layer" aria-hidden="true">
      <div className="snap-dark" />
      <div className="snap-flash" />
      <div className="snap-ring" />
      <canvas ref={canvas} className="snap-canvas" />
    </div>
  );
});

export default SnapTransition;
