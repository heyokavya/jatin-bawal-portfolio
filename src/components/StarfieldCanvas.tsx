import { useEffect, useRef } from 'react';

interface StarParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  ox: number;
  oy: number;
  radius: number;
  baseAlpha: number;
  twinklePhase: number;
  twinkleSpeed: number;
  color: string;
  isStarShape: boolean;
}

const PALETTE = [
  '244, 244, 245', // soft white
  '244, 244, 245',
  '244, 244, 245',
  '244, 244, 245',
  '230, 30, 42',   // vivid red
  '234, 88, 12',   // subtle burnt orange
] as const;

export function StarfieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarsePointerQuery = window.matchMedia('(pointer: coarse)');

    let prefersReduced = reducedMotionQuery.matches;
    let isCoarse = coarsePointerQuery.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
    };

    let particles: StarParticle[] = [];
    let rafId = 0;

    const buildParticles = () => {
      const area = width * height;
      const targetCount = isCoarse
        ? Math.min(28, Math.max(16, Math.floor(area / 32000)))
        : Math.min(68, Math.max(32, Math.floor(area / 22000)));

      particles = Array.from({ length: targetCount }, (_, i) => {
        const x = Math.random() * width;
        const y = Math.random() * height;
        const color = PALETTE[i % PALETTE.length];
        const isAccent = color !== '244, 244, 245';

        return {
          x,
          y,
          vx: (Math.random() - 0.5) * 0.16,
          vy: (Math.random() - 0.5) * 0.16,
          ox: 0,
          oy: 0,
          radius: isAccent ? 1.15 + Math.random() * 0.95 : 0.75 + Math.random() * 0.95,
          baseAlpha: isAccent ? 0.34 + Math.random() * 0.34 : 0.16 + Math.random() * 0.32,
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.006 + Math.random() * 0.012,
          color,
          isStarShape: i % 9 === 0,
        };
      });
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildParticles();
    };

    const drawFourPointStar = (x: number, y: number, r: number, color: string, alpha: number) => {
      const arm = r * 2.6;
      ctx.strokeStyle = `rgba(${color}, ${alpha * 0.85})`;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(x - arm, y);
      ctx.lineTo(x + arm, y);
      ctx.moveTo(x, y - arm);
      ctx.lineTo(x, y + arm);
      ctx.stroke();

      ctx.fillStyle = `rgba(${color}, ${alpha})`;
      ctx.beginPath();
      ctx.arc(x, y, r * 0.9, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      const influenceRadius = 175;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (animate) {
          p.x += p.vx;
          p.y += p.vy;
          p.twinklePhase += p.twinkleSpeed;

          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;

          if (!isCoarse && pointer.active) {
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const dist = Math.hypot(dx, dy);

            if (dist < influenceRadius && dist > 1) {
              const force = (1 - dist / influenceRadius) * 14;
              const targetOx = (dx / dist) * force;
              const targetOy = (dy / dist) * force;
              p.ox += (targetOx - p.ox) * 0.08;
              p.oy += (targetOy - p.oy) * 0.08;
            } else {
              p.ox *= 0.94;
              p.oy *= 0.94;
            }
          } else {
            p.ox *= 0.94;
            p.oy *= 0.94;
          }
        }

        const renderX = p.x + p.ox;
        const renderY = p.y + p.oy;

        const twinkle = animate ? 0.78 + 0.22 * Math.sin(p.twinklePhase) : 1;
        let alpha = p.baseAlpha * twinkle;

        if (!isCoarse && pointer.active) {
          const dist = Math.hypot(pointer.x - renderX, pointer.y - renderY);
          if (dist < influenceRadius) {
            const boost = (1 - dist / influenceRadius) * 0.38;
            alpha = Math.min(0.92, alpha + boost);

            // Delicate hairline connection near pointer
            if (dist < 110) {
              ctx.strokeStyle = `rgba(${p.color}, ${(1 - dist / 110) * 0.14})`;
              ctx.lineWidth = 0.65;
              ctx.beginPath();
              ctx.moveTo(renderX, renderY);
              ctx.lineTo(pointer.x, pointer.y);
              ctx.stroke();
            }
          }
        }

        if (p.isStarShape) {
          drawFourPointStar(renderX, renderY, p.radius, p.color, alpha);
        } else {
          ctx.fillStyle = `rgba(${p.color}, ${alpha})`;
          ctx.beginPath();
          ctx.arc(renderX, renderY, p.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const tick = () => {
      if (prefersReduced) {
        drawFrame(false);
        return;
      }
      drawFrame(true);
      rafId = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isCoarse || prefersReduced) return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onMotionChange = () => {
      prefersReduced = reducedMotionQuery.matches;
      window.cancelAnimationFrame(rafId);
      tick();
    };

    const onPointerTypeChange = () => {
      isCoarse = coarsePointerQuery.matches;
      buildParticles();
    };

    resize();
    tick();

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    reducedMotionQuery.addEventListener('change', onMotionChange);
    coarsePointerQuery.addEventListener('change', onPointerTypeChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
      reducedMotionQuery.removeEventListener('change', onMotionChange);
      coarsePointerQuery.removeEventListener('change', onPointerTypeChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}
