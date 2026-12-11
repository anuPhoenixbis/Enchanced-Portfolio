import { useEffect, useRef } from 'react';

/**
 * Immersive light-mode background.
 *
 * Layers: soft colour clouds that drift, a slow sheen, a fine grid, floating
 * dust that follows the pointer and a light grain. The cloud colours ease from
 * one section palette to the next, so the page never jumps.
 */

const THEMES = [
  { id: 'home', colors: ['#d2e4f8', '#e2dcef', '#f4e7d3'] },
  { id: 'skills', colors: ['#d6e8fa', '#e5def1', '#f7ebd7'] },
  { id: 'about', colors: ['#d8ece5', '#dde7f6', '#f6e8d4'] },
  { id: 'projects', colors: ['#d4e5f8', '#e2dcf1', '#f5e3d2'] },
  { id: 'contact', colors: ['#dce4f6', '#e9def1', '#f6e6d5'] },
];

const DUST_COLORS = [
  'rgba(147, 197, 253, 0.9)',
  'rgba(196, 181, 253, 0.85)',
  'rgba(253, 224, 170, 0.9)',
];

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

function hexToRgb(hex) {
  const value = hex.replace('#', '');
  return [
    parseInt(value.slice(0, 2), 16),
    parseInt(value.slice(2, 4), 16),
    parseInt(value.slice(4, 6), 16),
  ];
}

function mixRgb(from, to, t) {
  return `rgb(${Math.round(from[0] + (to[0] - from[0]) * t)}, ${Math.round(
    from[1] + (to[1] - from[1]) * t
  )}, ${Math.round(from[2] + (to[2] - from[2]) * t)})`;
}

/** Pre-renders a soft dot so each dust particle costs one drawImage call. */
function makeSprite(color) {
  const size = 64;
  const sprite = document.createElement('canvas');
  sprite.width = size;
  sprite.height = size;
  const context = sprite.getContext('2d');
  const gradient = context.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, color);
  gradient.addColorStop(0.45, color.replace(/[\d.]+\)$/, '0.26)'));
  gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
  context.fillStyle = gradient;
  context.fillRect(0, 0, size, size);
  return sprite;
}

export default function ImmersiveBackground() {
  const root = useRef(null);
  const canvas = useRef(null);

  useEffect(() => {
    const layer = root.current;
    const node = canvas.current;
    if (!layer || !node) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const context = node.getContext('2d');
    const sprites = DUST_COLORS.map(makeSprite);

    let width = 0;
    let height = 0;
    let dpr = 1;
    let dust = [];
    let frame = 0;

    let targetX = 0;
    let targetY = 0;
    let pointerX = 0;
    let pointerY = 0;

    let smoothProgress = 0;
    let lastPaint = 0;
    let lastColors = ['', '', ''];
    let stops = [];

    const buildStops = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      stops = THEMES.map((entry, index) => {
        const section = document.getElementById(entry.id);
        const raw = section
          ? (section.offsetTop + section.offsetHeight * 0.3) / maxScroll
          : index / (THEMES.length - 1);
        return { at: clamp(raw), rgb: entry.colors.map(hexToRgb) };
      }).sort((a, b) => a.at - b.at);
    };

    const applyTheme = (progress) => {
      if (!stops.length) return;

      let prev = stops[0];
      let next = stops[stops.length - 1];
      for (let i = 0; i < stops.length; i += 1) {
        if (stops[i].at <= progress) prev = stops[i];
        else {
          next = stops[i];
          break;
        }
      }
      if (next.at === prev.at) next = prev;

      const span = Math.max(0.0001, next.at - prev.at);
      const local = clamp((progress - prev.at) / span);

      for (let i = 0; i < 3; i += 1) {
        const color = mixRgb(prev.rgb[i], next.rgb[i], local);
        if (color !== lastColors[i]) {
          lastColors[i] = color;
          layer.style.setProperty(`--bg-c${i + 1}`, color);
        }
      }
    };

    const readProgress = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      return clamp(window.scrollY / maxScroll);
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      node.width = Math.floor(width * dpr);
      node.height = Math.floor(height * dpr);

      const count = width < 760 ? 22 : 46;
      dust = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 1.2 + Math.random() * 3,
        speed: 0.08 + Math.random() * 0.25,
        drift: (Math.random() - 0.5) * 0.16,
        alpha: 0.1 + Math.random() * 0.26,
        sprite: sprites[Math.floor(Math.random() * sprites.length)],
      }));

      buildStops();
      smoothProgress = readProgress();
      applyTheme(smoothProgress);
    };

    const onPointer = (event) => {
      targetX = (event.clientX / window.innerWidth - 0.5) * 2;
      targetY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const paintDust = () => {
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, width, height);

      dust.forEach((particle) => {
        particle.y -= particle.speed;
        particle.x += particle.drift;
        if (particle.y < -12) {
          particle.y = height + 12;
          particle.x = Math.random() * width;
        }
        if (particle.x < -12) particle.x = width + 12;
        if (particle.x > width + 12) particle.x = -12;

        const x = particle.x + pointerX * 14;
        const y = particle.y + pointerY * 10;
        const size = particle.radius * 4.5;

        context.globalAlpha = particle.alpha;
        context.drawImage(particle.sprite, x - size / 2, y - size / 2, size, size);
      });

      context.globalAlpha = 1;
    };

    const loop = (now) => {
      pointerX += (targetX - pointerX) * 0.045;
      pointerY += (targetY - pointerY) * 0.045;
      layer.style.setProperty('--px', (pointerX * 18).toFixed(2));
      layer.style.setProperty('--py', (pointerY * 18).toFixed(2));

      // Ease the palette toward the scroll position; CSS blends the rest.
      smoothProgress += (readProgress() - smoothProgress) * 0.075;

      if (now - lastPaint > 90) {
        lastPaint = now;
        applyTheme(smoothProgress);
      }

      if (!document.body.classList.contains('cinematic-active')) paintDust();

      frame = requestAnimationFrame(loop);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointer, { passive: true });
    if (!reduced) frame = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointer);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="immersive-bg" ref={root} aria-hidden="true">
      <div className="bg-wash" />
      <div className="bg-clouds">
        <span className="bg-blob bg-blob-1" />
        <span className="bg-blob bg-blob-2" />
        <span className="bg-blob bg-blob-3" />
      </div>
      <div className="bg-sheen" />
      <div className="bg-grid" />
      <canvas className="bg-dust" ref={canvas} />
      <div className="bg-vignette" />
      <div className="bg-grain" />
    </div>
  );
}
