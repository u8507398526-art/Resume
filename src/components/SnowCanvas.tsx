import { useEffect, useRef } from 'react';

interface SnowCanvasProps {
  snowEnabled: boolean;
  isDark: boolean;
}

interface SnowflakeParticle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  driftX: number;
  alpha: number;
  phase: number;
  rotation: number;
  rotationSpeed: number;
  detailed: boolean;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  hue: number;
}

interface SwirlParticle {
  kind: 'flake' | 'star';
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  rotSpeed: number;
  phase: number;
  alpha: number;
  decay: number;
  color: string;
}

export function triggerFxBurst(x: number, y: number, count = 18) {
  window.dispatchEvent(
    new CustomEvent('resume-fx-burst', {
      detail: { x, y, count },
    }),
  );
}

export function triggerSnowGlobeSwirl() {
  window.dispatchEvent(new CustomEvent('resume-snow-globe'));
}

function drawSnowflake(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  rotation: number,
  color: string,
  detailed: boolean,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  ctx.lineWidth = Math.max(0.85, size * 0.13);

  const arms = 6;
  const branchPos1 = size * 0.52;
  const branchLen1 = size * 0.34;
  const branchPos2 = size * 0.78;
  const branchLen2 = size * 0.2;

  ctx.beginPath();
  for (let i = 0; i < arms; i++) {
    const angle = (Math.PI * 2 * i) / arms;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);

    ctx.moveTo(0, 0);
    ctx.lineTo(cos * size, sin * size);

    const bx1 = cos * branchPos1;
    const by1 = sin * branchPos1;
    ctx.moveTo(bx1, by1);
    ctx.lineTo(
      bx1 + Math.cos(angle + 0.65) * branchLen1,
      by1 + Math.sin(angle + 0.65) * branchLen1,
    );
    ctx.moveTo(bx1, by1);
    ctx.lineTo(
      bx1 + Math.cos(angle - 0.65) * branchLen1,
      by1 + Math.sin(angle - 0.65) * branchLen1,
    );

    if (detailed) {
      const bx2 = cos * branchPos2;
      const by2 = sin * branchPos2;
      ctx.moveTo(bx2, by2);
      ctx.lineTo(
        bx2 + Math.cos(angle + 0.6) * branchLen2,
        by2 + Math.sin(angle + 0.6) * branchLen2,
      );
      ctx.moveTo(bx2, by2);
      ctx.lineTo(
        bx2 + Math.cos(angle - 0.6) * branchLen2,
        by2 + Math.sin(angle - 0.6) * branchLen2,
      );
    }
  }
  ctx.stroke();

  if (detailed) {
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.16, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.restore();
}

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

export function SnowCanvas({ snowEnabled, isDark }: SnowCanvasProps) {
  const snowRef = useRef<HTMLCanvasElement | null>(null);
  const fxRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const snowCanvas = snowRef.current;
    const fxCanvas = fxRef.current;
    if (!snowCanvas || !fxCanvas) return;

    const snowCtx = snowCanvas.getContext('2d');
    const fxCtx = fxCanvas.getContext('2d');
    if (!snowCtx || !fxCtx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafSnow = 0;
    let rafFx = 0;

    const flakes: SnowflakeParticle[] = [];
    const sparks: Spark[] = [];
    const swirlParticles: SwirlParticle[] = [];

    const createFlakes = () => {
      flakes.length = 0;
      const targetCount = Math.min(20, Math.max(10, Math.floor(width / 78)));
      for (let i = 0; i < targetCount; i++) {
        const size = 4 + Math.random() * 6;
        flakes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size,
          speedY: 0.28 + (size / 12) * 0.45 + Math.random() * 0.18,
          driftX: (Math.random() - 0.5) * 0.24,
          alpha: 0.13 + Math.random() * 0.18,
          phase: Math.random() * Math.PI * 2,
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.011,
          detailed: size > 7.4,
        });
      }
    };

    const resizeCanvases = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;

      for (const canvas of [snowCanvas, fxCanvas]) {
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
      }
      snowCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createFlakes();
    };

    resizeCanvases();
    window.addEventListener('resize', resizeCanvases);

    const spawnBurst = (x: number, y: number, count: number) => {
      if (reducedMotion) return;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
        const speed = 1.4 + Math.random() * 4.2;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.8,
          size: 1.8 + Math.random() * 2.8,
          alpha: 0.95,
          decay: 0.018 + Math.random() * 0.018,
          hue: Math.random() > 0.45 ? 282 : 210,
        });
      }
    };

    const spawnSnowGlobeSwirl = () => {
      if (reducedMotion) return;
      const starPalette = isDark
        ? ['#FDE68A', '#D8B4FE', '#BAE6FD', '#F0ABFC']
        : ['#9333EA', '#D97706', '#2563EB', '#C026D3'];

      const count = Math.min(54, Math.max(34, Math.floor(width / 26)));
      for (let i = 0; i < count; i++) {
        const isStar = i % 3 === 0;
        const fromLeft = Math.random() > 0.5;
        swirlParticles.push({
          kind: isStar ? 'star' : 'flake',
          x: Math.random() * width,
          y: Math.random() * height * 0.78,
          vx: (fromLeft ? 1 : -1) * (1.2 + Math.random() * 2.4),
          vy: -1.6 - Math.random() * 2.2,
          size: isStar ? 4.5 + Math.random() * 5 : 6 + Math.random() * 7.5,
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.08,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.75 + Math.random() * 0.25,
          decay: 0.0048 + Math.random() * 0.0038,
          color: isStar
            ? starPalette[Math.floor(Math.random() * starPalette.length)]
            : isDark
              ? '224, 234, 255'
              : '126, 34, 206',
        });
      }
    };

    const handleBurst = (event: Event) => {
      const custom = event as CustomEvent<{ x: number; y: number; count?: number }>;
      if (custom.detail) {
        spawnBurst(custom.detail.x, custom.detail.y, custom.detail.count ?? 18);
      }
    };

    window.addEventListener('resume-fx-burst', handleBurst);
    window.addEventListener('resume-snow-globe', spawnSnowGlobeSwirl);

    const animateSnow = () => {
      snowCtx.clearRect(0, 0, width, height);
      if (snowEnabled && !reducedMotion) {
        const rgb = isDark ? '224, 234, 255' : '126, 34, 206';
        for (const f of flakes) {
          f.phase += 0.01;
          f.y += f.speedY;
          f.x += f.driftX + Math.sin(f.phase) * 0.28;
          f.rotation += f.rotationSpeed;

          if (f.y > height + f.size * 2) {
            f.y = -f.size * 2;
            f.x = Math.random() * width;
          }
          if (f.x > width + f.size * 2) f.x = -f.size * 2;
          if (f.x < -f.size * 2) f.x = width + f.size * 2;

          const opacity = isDark ? f.alpha : f.alpha * 0.45;
          drawSnowflake(
            snowCtx,
            f.x,
            f.y,
            f.size,
            f.rotation,
            `rgba(${rgb}, ${opacity.toFixed(3)})`,
            f.detailed,
          );
        }
      }
      rafSnow = window.requestAnimationFrame(animateSnow);
    };

    const animateFx = () => {
      fxCtx.clearRect(0, 0, width, height);

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.06;
        s.vx *= 0.985;
        s.alpha -= s.decay;

        if (s.alpha <= 0.02) {
          sparks.splice(i, 1);
          continue;
        }

        fxCtx.beginPath();
        fxCtx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        fxCtx.fillStyle = `hsla(${s.hue}, 92%, ${isDark ? 72 : 52}%, ${s.alpha})`;
        fxCtx.fill();
      }

      // Snow globe celebratory vortex particles
      for (let i = swirlParticles.length - 1; i >= 0; i--) {
        const p = swirlParticles[i];
        p.phase += 0.06;
        p.vx *= 0.99;
        p.vy = Math.min(2.1, p.vy + 0.055);
        p.x += p.vx + Math.sin(p.phase) * 1.45;
        p.y += p.vy;
        p.rotation += p.rotSpeed;
        p.alpha -= p.decay;

        if (p.alpha <= 0.02 || p.y > height + 24) {
          swirlParticles.splice(i, 1);
          continue;
        }

        if (p.kind === 'star') {
          drawFourPointStar(fxCtx, p.x, p.y, p.size, p.rotation, p.color, p.alpha);
        } else {
          drawSnowflake(
            fxCtx,
            p.x,
            p.y,
            p.size,
            p.rotation,
            `rgba(${p.color}, ${(p.alpha * (isDark ? 0.85 : 0.65)).toFixed(3)})`,
            true,
          );
        }
      }

      rafFx = window.requestAnimationFrame(animateFx);
    };

    rafSnow = window.requestAnimationFrame(animateSnow);
    rafFx = window.requestAnimationFrame(animateFx);

    return () => {
      window.cancelAnimationFrame(rafSnow);
      window.cancelAnimationFrame(rafFx);
      window.removeEventListener('resize', resizeCanvases);
      window.removeEventListener('resume-fx-burst', handleBurst);
      window.removeEventListener('resume-snow-globe', spawnSnowGlobeSwirl);
    };
  }, [snowEnabled, isDark]);

  return (
    <>
      <canvas
        ref={snowRef}
        aria-hidden="true"
        className="no-print fixed inset-0 pointer-events-none z-0"
      />
      <canvas
        ref={fxRef}
        aria-hidden="true"
        className="no-print fixed inset-0 pointer-events-none z-50"
      />
    </>
  );
}
