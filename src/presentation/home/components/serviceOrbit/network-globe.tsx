'use client';

import { type RefObject, useEffect, useRef } from 'react';
import styles from './serviceOrbit.module.scss';

const nodeCount = 108;
const goldenAngle = Math.PI * (3 - Math.sqrt(5));
const nodes = Array.from({ length: nodeCount }, (_, index) => {
  const y = 1 - (index + .5) * 2 / nodeCount;
  const distance = Math.sqrt(1 - y * y);
  const angle = index * goldenAngle;
  return { x: Math.cos(angle) * distance, y, z: Math.sin(angle) * distance };
});
const bonds = nodes.flatMap((start, index) => nodes.flatMap((end, next) => (
  next > index && Math.hypot(start.x - end.x, start.y - end.y, start.z - end.z) < .43
    ? [{ from: index, to: next }]
    : []
)));
const satellites = Array.from({ length: 52 }, (_, index) => ({
  angle: index * goldenAngle,
  distance: 1.08 + ((index * 17) % 29) / 70,
  phase: index * .92,
}));

export default function NetworkGlobe({ progress }: { progress: RefObject<number> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let visible = false;
    let size = 0;

    const glow = document.createElement('canvas');
    glow.width = glow.height = 128;
    const glowContext = glow.getContext('2d');
    if (glowContext) {
      const gradient = glowContext.createRadialGradient(64, 64, 0, 64, 64, 64);
      gradient.addColorStop(0, 'rgba(127, 252, 255, .92)');
      gradient.addColorStop(.24, 'rgba(51, 214, 249, .55)');
      gradient.addColorStop(1, 'rgba(29, 164, 254, 0)');
      glowContext.fillStyle = gradient;
      glowContext.fillRect(0, 0, glow.width, glow.height);
    }

    const draw = (time: number) => {
      frame = 0;
      if (!size) return;
      const pixels = Math.min(4096, Math.round(size * (window.devicePixelRatio || 1)));
      if (canvas.width !== pixels || canvas.height !== pixels) {
        canvas.width = canvas.height = pixels;
      }
      const density = pixels / size;
      context.setTransform(density, 0, 0, density, 0, 0);
      const travel = motion.matches ? 0 : progress.current;
      const rotation = .5 + time * .00016 + travel * 1.2;
      const cos = Math.cos(rotation);
      const sin = Math.sin(rotation);
      const center = size / 2;
      const radius = size * .33;
      context.clearRect(0, 0, size, size);

      const projected = nodes.map(node => {
        const x = node.x * cos - node.z * sin;
        const z = node.x * sin + node.z * cos;
        const y = node.y * .966 - z * .259;
        const depth = node.y * .259 + z * .966;
        return { x: center + x * radius, y: center + y * radius, depth };
      });
      for (const { from, to } of bonds) {
        const start = projected[from];
        const end = projected[to];
        const depth = (start.depth + end.depth + 2) / 4;
        context.strokeStyle = `rgba(87, 226, 255, ${.04 + depth ** 2 * .48})`;
        context.lineWidth = .65 + depth * .4;
        context.beginPath();
        context.moveTo(start.x, start.y);
        context.lineTo(end.x, end.y);
        context.stroke();
      }
      satellites.forEach(({ angle, distance, phase }, index) => {
        const orbit = angle + rotation * (index % 2 ? .27 : -.19);
        const x = center + Math.cos(orbit) * radius * distance;
        const y = center + Math.sin(orbit) * radius * distance;
        context.globalAlpha = .24 + (.5 + Math.sin(time * .002 + phase) * .5) * .42;
        const width = index % 5 ? 12 : 25;
        context.drawImage(glow, x - width / 2, y - width / 2, width, width);
      });
      projected.forEach(({ x, y, depth }, index) => {
        const front = Math.max(0, depth);
        const width = (index % 7 === 0 ? 31 : 17) * (.7 + front * .5);
        context.globalAlpha = .24 + front * .76;
        context.drawImage(glow, x - width / 2, y - width / 2, width, width);
        context.beginPath();
        context.arc(x, y, .8 + front * (index % 7 === 0 ? 2.25 : 1), 0, Math.PI * 2);
        context.fillStyle = '#d3ffff';
        context.fill();
      });
      context.globalAlpha = 1;
      if (visible && !motion.matches) frame = requestAnimationFrame(draw);
    };

    const refresh = () => {
      cancelAnimationFrame(frame);
      draw(motion.matches ? 0 : performance.now());
    };
    const resize = new ResizeObserver(([entry]) => {
      size = entry.contentRect.width;
      refresh();
    });
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    resize.observe(canvas);
    intersection.observe(canvas);
    motion.addEventListener('change', refresh);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
      motion.removeEventListener('change', refresh);
    };
  }, [progress]);

  return (
    <div className={styles.globe} aria-hidden="true">
      <canvas ref={canvasRef} className={styles.globeMesh} />
    </div>
  );
}
