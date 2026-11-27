import { useEffect, useRef, useState } from 'react';

interface StarCursorProps {
  isDark: boolean;
}

interface TrailStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  rotSpeed: number;
  alpha: number;
  decay: number;
  color: string;
}

const STAR_COLORS_DARK = ['#FDE68A', '#D8B4FE', '#E0F2FE', '#F0ABFC'];
const STAR_COLORS_LIGHT = ['#9333EA', '#D97706', '#6366F1', '#C026D3'];

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  outerR: number,
  rotation: number,
  color: string,
  alpha: number,
) {
  const innerR = outerR * 0.34;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.globalAlpha = Math.max(0, alpha);
  ctx.fillStyle = color;

  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI * i) / 4;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function StarCursor({ isDark }: StarCursorProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerElRef = useRef<HTMLDivElement | null>(null);
  const ringElRef = useRef<HTMLDivElement | null>(null);

  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || reducedMotion) {
      setEnabled(false);
      return;
    }
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let lastSpawnX = -100;
    let lastSpawnY = -100;
    let isVisible = false;
    let isInteractive = false;

    const stars: TrailStar[] = [];
    const palette = isDark ? STAR_COLORS_DARK : STAR_COLORS_LIGHT;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const spawnStar = (x: number, y: number, boost = false) => {
      if (stars.length > 48) stars.shift();
      stars.push({
        x: x + (Math.random() - 0.5) * 6,
        y: y + (Math.random() - 0.5) * 6,
        vx: (Math.random() - 0.5) * (boost ? 1.6 : 0.7),
        vy: 0.25 + Math.random() * (boost ? 1.2 : 0.65),
        size: (boost ? 4.8 : 3.2) + Math.random() * 3.4,
        rotation: Math.random() * Math.PI,
        rotSpeed: (Math.random() - 0.5) * 0.09,
        alpha: boost ? 0.92 : 0.76,
        decay: 0.024 + Math.random() * 0.016,
        color: palette[Math.floor(Math.random() * palette.length)],
      });
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isVisible) {
        isVisible = true;
        ringX = mouseX;
        ringY = mouseY;
        lastSpawnX = mouseX;
        lastSpawnY = mouseY;
      }

      // Check if hovering an interactive element for subtle halo feedback
      const target = e.target as HTMLElement | null;
      isInteractive = Boolean(
        target?.closest('a, button, [role="button"], [role="tab"], canvas'),
      );

      if (pointerElRef.current) {
        pointerElRef.current.style.opacity = '1';
        pointerElRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${isInteractive ? 1.22 : 1})`;
      }

      const dist = Math.hypot(mouseX - lastSpawnX, mouseY - lastSpawnY);
      if (dist >= 16) {
        spawnStar(mouseX, mouseY);
        lastSpawnX = mouseX;
        lastSpawnY = mouseY;
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      for (let i = 0; i < 4; i++) {
        spawnStar(e.clientX, e.clientY, true);
      }
    };

    const handleMouseLeave = () => {
      isVisible = false;
      if (pointerElRef.current) pointerElRef.current.style.opacity = '0';
      if (ringElRef.current) ringElRef.current.style.opacity = '0';
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Smoothly trailing subtle cursor aura ring
      if (isVisible && ringElRef.current) {
        ringX += (mouseX - ringX) * 0.22;
        ringY += (mouseY - ringY) * 0.22;
        ringElRef.current.style.opacity = isInteractive ? '0.85' : '0.45';
        ringElRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${isInteractive ? 1.35 : 1})`;
      }

      for (let i = stars.length - 1; i >= 0; i--) {
        const s = stars[i];
        s.x += s.vx;
        s.y += s.vy;
        s.rotation += s.rotSpeed;
        s.alpha -= s.decay;
        s.size *= 0.992;

        if (s.alpha <= 0.02) {
          stars.splice(i, 1);
          continue;
        }

        drawFourPointStar(ctx, s.x, s.y, s.size, s.rotation, s.color, s.alpha);
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [enabled, isDark]);

  if (!enabled) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="no-print fixed inset-0 pointer-events-none z-[60]"
      />

      {/* Soft trailing cursor halo */}
      <div
        ref={ringElRef}
        aria-hidden="true"
        className="no-print fixed top-0 left-0 w-7 h-7 rounded-full border border-purple-400/60 dark:border-purple-300/55 pointer-events-none z-[60] opacity-0 transition-[opacity] duration-200 will-change-transform"
        style={{
          boxShadow: isDark
            ? '0 0 12px rgba(192, 132, 252, 0.35)'
            : '0 0 10px rgba(147, 51, 234, 0.22)',
        }}
      />

      {/* Crisp tiny star accent at pointer */}
      <div
        ref={pointerElRef}
        aria-hidden="true"
        className="no-print fixed top-0 left-0 pointer-events-none z-[60] opacity-0 transition-[opacity] duration-150 will-change-transform"
      >
        <svg
          width="12"
          height="12"
          viewBox="0 0 16 16"
          fill="none"
          className="text-purple-600 dark:text-amber-200 drop-shadow-[0_0_6px_rgba(192,132,252,0.85)]"
        >
          <path
            d="M8 0.5L9.9 6.1L15.5 8L9.9 9.9L8 15.5L6.1 9.9L0.5 8L6.1 6.1L8 0.5Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </>
  );
}
