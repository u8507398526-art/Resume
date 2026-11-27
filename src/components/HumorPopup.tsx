import { useEffect } from 'react';
import { Laugh, RefreshCw, X } from 'lucide-react';
import { RESUME_BY_LANG, type Language } from '../data/resumeData';
import { triggerFxBurst } from './SnowCanvas';
import { soundFX } from '../utils/soundEffects';

interface HumorPopupProps {
  lang: Language;
  open: boolean;
  jokeIndex: number;
  onClose: () => void;
  onNext: () => void;
}

export function HumorPopup({ lang, open, jokeIndex, onClose, onNext }: HumorPopupProps) {
  const copy = RESUME_BY_LANG[lang].humor;
  const total = copy.jokes.length;
  const currentJoke = copy.jokes[jokeIndex % total];

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundFX.playClick();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <aside
      role="dialog"
      aria-label={copy.cardKicker}
      className="no-print fixed top-20 right-4 sm:right-6 z-40 w-[calc(100vw-2rem)] max-w-sm rounded-2xl border border-purple-300/60 dark:border-purple-500/40 bg-white/95 dark:bg-[#0E1324]/95 backdrop-blur-md shadow-2xl p-5 space-y-3.5 transition-all duration-300"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-purple-600 dark:text-purple-300">
          <Laugh className="w-4 h-4 shrink-0" />
          <span>{copy.cardKicker}</span>
          <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">
            ·
          </span>
          <span className="font-mono-tabular text-slate-500 dark:text-slate-400">
            {(jokeIndex % total) + 1} / {total}
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            soundFX.playClick();
            onClose();
          }}
          aria-label={copy.closeAria}
          className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Joke Title & Dialogue */}
      <div className="space-y-2">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
          {currentJoke.title}
        </h3>
        <div className="space-y-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
          {currentJoke.lines.map((line, idx) => (
            <p key={idx}>{line}</p>
          ))}
        </div>
      </div>

      {/* Footer Action */}
      <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-end">
        <button
          type="button"
          onClick={(e) => {
            soundFX.playClick();
            triggerFxBurst(e.clientX, e.clientY, 12);
            onNext();
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-purple-600 hover:bg-purple-500 text-white transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          {copy.nextButton}
        </button>
      </div>
    </aside>
  );
}
