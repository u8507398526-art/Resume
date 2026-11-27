import { useEffect, useState } from 'react';

interface ScrollProgressBarProps {
  /** Triggers recalculation when filtered content changes document height */
  recalcDep?: string;
}

export function ScrollProgressBar({ recalcDep }: ScrollProgressBarProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      const ratio = Math.min(1, Math.max(0, scrollTop / docHeight));
      setProgress(ratio);
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [recalcDep]);

  const percent = Math.round(progress * 100);

  return (
    <div
      role="progressbar"
      aria-label="Прогрес перегляду резюме"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      className="no-print absolute inset-x-0 bottom-0 h-[2.5px] bg-slate-200/50 dark:bg-slate-800/70 overflow-hidden pointer-events-none"
    >
      <div
        className="h-full w-full origin-left bg-gradient-to-r from-purple-600 via-fuchsia-500 to-purple-400 dark:from-purple-500 dark:via-fuchsia-400 dark:to-sky-300 shadow-[0_0_8px_rgba(192,132,252,0.55)] will-change-transform"
        style={{
          transform: `scaleX(${progress})`,
        }}
      />
    </div>
  );
}
