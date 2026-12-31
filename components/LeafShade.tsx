'use client';

import { useEffect, useRef } from 'react';
import styles from './LeafShade.module.css';

// Both layers use the same 1800 × 800 coordinate system as the still cover.
function makeCanopy() {
  let seed = 71;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  function branch(angle: number, length: number, depth: number): Branch {
    const children = [];
    const leaves = [];
    if (depth) {
      for (let i = -1; i <= 1; i++) {
        children.push(branch(i * (.38 + random() * .6) + random() * .36 - .18,
          length * (.58 + random() * .25), depth - 1));
      }
    } else {
      for (let i = 0; i < 4; i++) {
        leaves.push({ angle: i * 1.12 + random() * .59, size: 20 + random() * 37 });
      }
    }
    return { angle, length, children, leaves };
  }

  return [0, 1].map(layer => [
    { x: 1860, y: 260 + layer * 130, tree: branch(3.65, 300, 5) },
    { x: 1430 - layer * 230, y: -110, tree: branch(2.15, 206, 4) },
    { x: 1750, y: -100, tree: branch(2.16, 244, 4) },
  ]);
}

type Branch = {
  angle: number;
  length: number;
  children: Branch[];
  leaves: { angle: number; size: number }[];
};

function paint(ctx: CanvasRenderingContext2D, roots: ReturnType<typeof makeCanopy>[number],
  time: number, gust: number, strength: number) {
  ctx.setTransform(.5, 0, 0, .5, 0, 0);
  ctx.clearRect(0, 0, 1800, 800);
  ctx.fillStyle = '#302921';
  ctx.beginPath();

  // Each joint inherits its parent's rotation. Short twigs flex more than the trunk.
  function draw(node: Branch, x: number, y: number, parent: number) {
    const phase = time * 1.65 - x * .004 + y * .003;
    const wind = Math.sin(phase) + .46 * Math.sin(phase * 1.73 + time * .37) + gust;
    const angle = parent + node.angle + strength * wind * (12 / (node.length + 65));
    const dx = Math.cos(angle) * node.length;
    const dy = Math.sin(angle) * node.length;
    const u = x + dx, v = y + dy;
    ctx.moveTo(x - dy * .035, y + dx * .035);
    ctx.lineTo(x + dy * .035, y - dx * .035);
    ctx.lineTo(u + dy * .02, v - dx * .02);
    ctx.lineTo(u - dy * .02, v + dx * .02);
    ctx.closePath();
    for (const child of node.children) draw(child, u, v, angle);
    for (const leaf of node.leaves) {
      const tilt = angle + leaf.angle + strength * .32 * Math.sin(phase * 3 + leaf.size);
      const lx = Math.cos(tilt) * leaf.size, ly = Math.sin(tilt) * leaf.size;
      ctx.moveTo(u, v);
      ctx.quadraticCurveTo(u + lx * .45 - ly * .34, v + ly * .45 + lx * .34, u + lx, v + ly);
      ctx.quadraticCurveTo(u + lx * .55 + ly * .34, v + ly * .55 - lx * .34, u, v);
    }
  }
  for (const root of roots) draw(root.tree, root.x, root.y, 0);
  ctx.fill();
}

type LeafShadeProps = {
  strength?: number;
  speed?: number;
  opacity?: number;
};

export default function LeafShade({ strength = 1, speed = 1, opacity = .21 }: LeafShadeProps) {
  const shade = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = shade.current!;
    const cover = element.parentElement!;
    const [far, near] = Array.from(element.querySelectorAll('canvas'), c => c.getContext('2d'));
    if (!far || !near) return;
    const [background, foreground] = makeCanopy();
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false, frame = 0, last = 0, gust = 0;

    function tick(now: number) {
      frame = requestAnimationFrame(tick);
      if (now - last < 32) return;
      gust *= Math.exp(-(now - last) / 950);
      last = now;
      paint(far!, background, now * speed * .00065 + 2, gust * .5, strength);
      paint(near!, foreground, now * speed * .001, gust, strength);
      element.classList.add(styles.moving);
    }
    function update() {
      cancelAnimationFrame(frame);
      if (visible && !reduced.matches && !document.hidden) frame = requestAnimationFrame(tick);
      else if (reduced.matches) element.classList.remove(styles.moving);
    }
    function breeze(event: PointerEvent) {
      if (event.isPrimary && !reduced.matches) {
        gust = Math.max(-1.6, Math.min(1.6, gust - event.movementX * .009));
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(element);
    reduced.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    cover.addEventListener('pointermove', breeze);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      reduced.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
      cover.removeEventListener('pointermove', breeze);
    };
  }, [speed, strength]);

  return (
    <div ref={shade} className={styles.shade} style={{ opacity }} data-leaf-shade="" aria-hidden="true">
      <canvas width="900" height="400" />
      <canvas width="900" height="400" />
    </div>
  );
}
