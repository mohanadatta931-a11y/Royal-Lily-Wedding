import { useEffect, useRef } from 'react';

interface RosePetal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  angle: number;
  spin: number;
  swayOffset: number;
  flipSpeed: number;
  opacity: number;
  palette: 'pink' | 'blush' | 'white' | 'rose';
}

const PALETTES: Record<RosePetal['palette'], [string, string]> = {
  pink: ['#f5b4c8', '#d97a98'],
  blush: ['#fbe2ea', '#eeaec3'],
  white: ['#fffdfb', '#f1dde4'],
  rose: ['#e896b0', '#bf5e7e'],
};

interface SilkPetalBackdropProps {
  zIndexClass?: string;
  petalCount?: number;
}

export function SilkPetalBackdrop({ zIndexClass = 'z-0', petalCount }: SilkPetalBackdropProps) {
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

    const kinds: RosePetal['palette'][] = ['pink', 'blush', 'white', 'rose'];
    const count = petalCount ?? (width >= 768 ? 24 : 15);
    const petals: RosePetal[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 7 + Math.random() * 8,
      speedY: 0.18 + Math.random() * 0.28,
      speedX: (Math.random() - 0.5) * 0.18,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.008,
      swayOffset: Math.random() * Math.PI * 2,
      flipSpeed: 0.7 + Math.random() * 0.9,
      opacity: 0.52 + Math.random() * 0.34,
      palette: kinds[i % kinds.length],
    }));

    let rafId = 0;
    let tick = 0;

    const draw = () => {
      if (document.hidden) {
        rafId = requestAnimationFrame(draw);
        return;
      }

      tick += 0.009;
      ctx.clearRect(0, 0, width, height);

      for (const p of petals) {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(tick * 1.15 + p.swayOffset) * 0.28;
        p.angle += p.spin;

        if (p.y > height + 30) {
          p.y = -26;
          p.x = Math.random() * width;
        }
        if (p.x > width + 30) p.x = -26;
        if (p.x < -30) p.x = width + 26;

        const [lightCol, darkCol] = PALETTES[p.palette];
        const flipScale = 0.58 + 0.42 * Math.sin(tick * p.flipSpeed + p.swayOffset);

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.scale(flipScale, 1);
        ctx.globalAlpha = p.opacity;

        // Realistic organic curved rose petal with soft depth gradient
        const grad = ctx.createLinearGradient(-p.size, -p.size, p.size, p.size);
        grad.addColorStop(0, lightCol);
        grad.addColorStop(1, darkCol);
        ctx.fillStyle = grad;

        ctx.beginPath();
        ctx.moveTo(0, p.size * 0.9);
        ctx.bezierCurveTo(
          p.size * 0.95,
          p.size * 0.55,
          p.size * 1.05,
          -p.size * 0.55,
          p.size * 0.22,
          -p.size * 0.92
        );
        ctx.quadraticCurveTo(0, -p.size * 0.72, -p.size * 0.22, -p.size * 0.92);
        ctx.bezierCurveTo(
          -p.size * 1.05,
          -p.size * 0.55,
          -p.size * 0.95,
          p.size * 0.55,
          0,
          p.size * 0.9
        );
        ctx.closePath();
        ctx.fill();

        // Delicate soft rim highlight
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
        ctx.lineWidth = 0.6;
        ctx.stroke();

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
      className={`pointer-events-none fixed inset-0 ${zIndexClass} overflow-hidden`}
    >
      <div className="silk-orb silk-orb-1" />
      <div className="silk-orb silk-orb-2" />
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
