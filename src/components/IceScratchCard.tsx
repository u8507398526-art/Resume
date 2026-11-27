import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Copy, Mail, MessageCircle, RotateCcw, Send, Snowflake } from 'lucide-react';
import { CONTACT_ACTIONS, RESUME_BY_LANG, type ContactAction, type Language } from '../data/resumeData';
import { triggerFxBurst } from './SnowCanvas';
import { soundFX } from '../utils/soundEffects';

interface IceScratchCardProps {
  iceMelted: boolean;
  onMeltedChange: (melted: boolean) => void;
  lang: Language;
}

function ContactIcon({ id }: { id: ContactAction['id'] }) {
  if (id === 'whatsapp') return <MessageCircle className="w-4 h-4 text-emerald-500 shrink-0" />;
  if (id === 'telegram') return <Send className="w-4 h-4 text-sky-500 shrink-0" />;
  return <Mail className="w-4 h-4 text-purple-500 dark:text-purple-300 shrink-0" />;
}

export function IceScratchCard({ iceMelted, onMeltedChange, lang }: IceScratchCardProps) {
  const copy = RESUME_BY_LANG[lang].iceCard;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const checkCounterRef = useRef(0);

  const [meltPercent, setMeltPercent] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const paintIceSurface = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const width = Math.max(300, Math.floor(rect.width));
    const height = Math.max(250, Math.floor(rect.height));

    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, width, height);

    // Frosted crystalline ice gradient base
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#1e2948');
    grad.addColorStop(0.5, '#2b325c');
    grad.addColorStop(1, '#261a44');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle crystalline frost facets
    for (let i = 0; i < 42; i++) {
      const fx = Math.random() * width;
      const fy = Math.random() * height;
      const radius = 24 + Math.random() * 64;
      const facet = ctx.createRadialGradient(fx, fy, 2, fx, fy, radius);
      facet.addColorStop(0, 'rgba(224, 231, 255, 0.14)');
      facet.addColorStop(1, 'rgba(168, 85, 247, 0)');
      ctx.fillStyle = facet;
      ctx.beginPath();
      ctx.arc(fx, fy, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // Crisp frost veins
    ctx.strokeStyle = 'rgba(226, 232, 255, 0.14)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 16; i++) {
      ctx.beginPath();
      const sx = Math.random() * width;
      const sy = Math.random() * height;
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx + (Math.random() - 0.5) * 140, sy + (Math.random() - 0.5) * 90);
      ctx.stroke();
    }

    // Delicate crystalline snowflakes etched on the ice surface
    const drawMiniFlake = (cx: number, cy: number, r: number, rot: number) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.strokeStyle = 'rgba(224, 231, 255, 0.22)';
      ctx.lineWidth = 1.1;
      ctx.lineCap = 'round';
      ctx.beginPath();
      for (let k = 0; k < 6; k++) {
        const a = (Math.PI * 2 * k) / 6;
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        const bx = Math.cos(a) * r * 0.58;
        const by = Math.sin(a) * r * 0.58;
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(a + 0.65) * r * 0.3, by + Math.sin(a + 0.65) * r * 0.3);
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(a - 0.65) * r * 0.3, by + Math.sin(a - 0.65) * r * 0.3);
      }
      ctx.stroke();
      ctx.restore();
    };

    for (let i = 0; i < 12; i++) {
      drawMiniFlake(
        24 + Math.random() * (width - 48),
        24 + Math.random() * (height - 48),
        8 + Math.random() * 10,
        Math.random() * Math.PI,
      );
    }

    // Center prompt on the frost layer
    ctx.fillStyle = 'rgba(248, 250, 252, 0.95)';
    ctx.font = '600 18px Manrope, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(copy.canvasPromptLine1, width / 2, height / 2 - 12);

    ctx.fillStyle = 'rgba(216, 180, 254, 0.9)';
    ctx.font = '500 13px Manrope, system-ui, sans-serif';
    ctx.fillText(copy.canvasPromptLine2, width / 2, height / 2 + 16);
  }, [copy.canvasPromptLine1, copy.canvasPromptLine2]);

  useEffect(() => {
    if (!iceMelted) {
      paintIceSurface();
      setMeltPercent(0);
    }
  }, [iceMelted, paintIceSurface]);

  useEffect(() => {
    const handleResize = () => {
      if (!iceMelted) {
        paintIceSurface();
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [iceMelted, paintIceSurface]);

  const computeClearedRatio = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return 0;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return 0;

    const { width, height } = canvas;
    const data = ctx.getImageData(0, 0, width, height).data;
    let transparent = 0;
    let sampled = 0;
    for (let i = 3; i < data.length; i += 64) {
      sampled++;
      if (data[i] < 110) transparent++;
    }
    return sampled > 0 ? Math.round((transparent / sampled) * 100) : 0;
  }, []);

  const meltAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || iceMelted) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = 'destination-out';
    const radius = 34;

    const drawStamp = (px: number, py: number) => {
      const brush = ctx.createRadialGradient(px, py, radius * 0.25, px, py, radius);
      brush.addColorStop(0, 'rgba(0,0,0,1)');
      brush.addColorStop(0.7, 'rgba(0,0,0,0.82)');
      brush.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = brush;
      ctx.beginPath();
      ctx.arc(px, py, radius, 0, Math.PI * 2);
      ctx.fill();
    };

    if (lastPointRef.current) {
      const dx = x - lastPointRef.current.x;
      const dy = y - lastPointRef.current.y;
      const dist = Math.hypot(dx, dy);
      const steps = Math.max(1, Math.ceil(dist / 10));
      for (let i = 1; i <= steps; i++) {
        drawStamp(
          lastPointRef.current.x + (dx * i) / steps,
          lastPointRef.current.y + (dy * i) / steps,
        );
      }
    } else {
      drawStamp(x, y);
    }

    lastPointRef.current = { x, y };
    checkCounterRef.current += 1;
    soundFX.playIceScratch();

    if (checkCounterRef.current % 6 === 0) {
      triggerFxBurst(clientX, clientY, 4);
      const pct = computeClearedRatio();
      setMeltPercent(pct);
      if (pct >= 52) {
        onMeltedChange(true);
        setMeltPercent(100);
        soundFX.playSuccessChime();
        triggerFxBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 28);
      }
    }
  };

  const handleInstantMelt = () => {
    const rect = containerRef.current?.getBoundingClientRect();
    onMeltedChange(true);
    setMeltPercent(100);
    soundFX.playSuccessChime();
    if (rect) {
      triggerFxBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 26);
    }
  };

  const handleRefreeze = () => {
    soundFX.playClick();
    onMeltedChange(false);
    setMeltPercent(0);
    lastPointRef.current = null;
  };

  const handleCopy = async (id: string, value: string) => {
    soundFX.playClick();
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div id="ice-card" className="scroll-mt-24">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-medium text-purple-600 dark:text-purple-300 mb-2">
            {copy.kicker}
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
            {copy.title}
          </h2>
        </div>

        <div className="flex items-center gap-3 no-print">
          {!iceMelted ? (
            <>
              <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
                {copy.meltedLabel}: {meltPercent}%
              </span>
              <button
                type="button"
                onClick={handleInstantMelt}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-purple-400 dark:hover:border-purple-400 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Snowflake className="w-3.5 h-3.5 text-purple-500 dark:text-purple-300" />
                {copy.instantMelt}
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={handleRefreeze}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-purple-400 dark:hover:border-purple-400 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {copy.refreeze}
            </button>
          )}
        </div>
      </div>

      <div
        ref={containerRef}
        className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E1324] overflow-hidden min-h-[270px] select-none"
      >
        {/* Revealed thank-you message and ONLY 3 direct contact buttons */}
        <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="pb-5 border-b border-slate-200/80 dark:border-slate-800 space-y-1.5">
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white">
              {copy.thankYouTitle}
            </h3>
            <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 max-w-3xl">
              {copy.thankYouBody}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {CONTACT_ACTIONS.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-2 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 hover:border-purple-400/70 dark:hover:border-purple-500/60 transition-colors"
              >
                <a
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="flex items-center gap-3 min-w-0 flex-1 group"
                >
                  <span className="w-9 h-9 rounded-lg bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700 flex items-center justify-center shrink-0">
                    <ContactIcon id={item.id} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors">
                      {item.label}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 truncate">
                      {item.value}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(item.id, item.value)}
                  aria-label={`${copy.copyAriaPrefix} ${item.label}`}
                  title={copiedId === item.id ? copy.copiedLabel : `${copy.copyAriaPrefix} ${item.label}`}
                  className="no-print p-2 rounded-lg text-slate-500 hover:text-purple-600 dark:text-slate-400 dark:hover:text-purple-300 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
                >
                  {copiedId === item.id ? (
                    <Check className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive frosted ice scratch canvas */}
        <canvas
          ref={canvasRef}
          onPointerDown={(e) => {
            if (iceMelted) return;
            isDrawingRef.current = true;
            lastPointRef.current = null;
            e.currentTarget.setPointerCapture(e.pointerId);
            meltAt(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (!isDrawingRef.current || iceMelted) return;
            meltAt(e.clientX, e.clientY);
          }}
          onPointerUp={() => {
            isDrawingRef.current = false;
            lastPointRef.current = null;
          }}
          onPointerCancel={() => {
            isDrawingRef.current = false;
            lastPointRef.current = null;
          }}
          className={`no-print absolute inset-0 w-full h-full touch-none cursor-crosshair transition-opacity duration-500 ${
            iceMelted ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        />
      </div>
    </div>
  );
}
