import { useEffect, useRef } from 'react';

interface PetalParticle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  angle: number;
  spin: number;
  swayOffset: number;
  opacity: number;
  kind: 'petal' | 'mote';
  hue: string;
}

const PETAL_COLORS = [
  'rgba(235, 168, 192, 0.45)',
  'rgba(218, 134, 164, 0.35)',
  'rgba(249, 214, 226, 0.55)',
  'rgba(215, 168, 110, 0.32)',
];

export function SilkPetalBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const count = width >= 768 ? 18 : 12;
    const particles: PetalParticle[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: i % 3 === 0 ? 2 + Math.random() * 2 : 5 + Math.random() * 5.5,
      speedY: 0.1 + Math.random() * 0.16,
      speedX: (Math.random() - 0.5) * 0.1,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.004,
      swayOffset: Math.random() * Math.PI * 2,
      opacity: 0.24 + Math.random() * 0.36,
      kind: i % 3 === 0 ? 'mote' : 'petal',
      hue: PETAL_COLORS[i % PETAL_COLORS.length],
    }));

    let rafId = 0;
    let tick = 0;

    const draw = () => {
      if (document.hidden) {
        rafId = requestAnimationFrame(draw);
        return;
      }

      tick += 0.007;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(tick + p.swayOffset) * 0.16;
        p.angle += p.spin;

        if (p.y > height + 24) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 24) p.x = -20;
        if (p.x < -24) p.x = width + 20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = p.opacity;

        if (p.kind === 'mote') {
          ctx.fillStyle = 'rgba(215, 168, 110, 0.55)';
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Soft organic watercolor petal silhouette
          ctx.fillStyle = p.hue;
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.bezierCurveTo(
            p.size * 0.85,
            -p.size * 0.45,
            p.size * 0.75,
            p.size * 0.75,
            0,
            p.size
          );
          ctx.bezierCurveTo(
            -p.size * 0.75,
            p.size * 0.75,
            -p.size * 0.85,
            -p.size * 0.45,
            0,
            -p.size
          );
          ctx.fill();
        }
        ctx.restore();
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Ultra-smooth GPU ambient silk aura */}
      <div className="silk-orb silk-orb-1" />
      <div className="silk-orb silk-orb-2" />
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
