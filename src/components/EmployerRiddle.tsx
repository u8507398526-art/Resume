import { useEffect, useState } from 'react';
import { ArrowDown, CheckCircle2, HelpCircle, Lightbulb, RefreshCw } from 'lucide-react';
import { RESUME_BY_LANG, type Language } from '../data/resumeData';
import { triggerFxBurst } from './SnowCanvas';
import { soundFX } from '../utils/soundEffects';

interface EmployerRiddleProps {
  lang: Language;
  onNavigateToContacts?: () => void;
}

export function EmployerRiddle({ lang, onNavigateToContacts }: EmployerRiddleProps) {
  const copy = RESUME_BY_LANG[lang].riddle;
  const [riddleIndex, setRiddleIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);

  // Reset feedback selection cleanly when switching riddle
  const currentRiddle = copy.items[riddleIndex % copy.items.length];
  const selectedOption = currentRiddle.options.find((opt) => opt.id === selectedId) ?? null;

  useEffect(() => {
    setShowHint(false);
  }, [riddleIndex]);

  const handleSelect = (
    optionId: string,
    isCorrect: boolean,
    e: React.MouseEvent<HTMLButtonElement>,
  ) => {
    setSelectedId(optionId);
    if (isCorrect) {
      soundFX.playSuccessChime();
      triggerFxBurst(e.clientX, e.clientY, 24);
    } else {
      soundFX.playSoftNudge();
    }
  };

  const handleNextRiddle = () => {
    soundFX.playClick();
    setRiddleIndex((prev) => (prev + 1) % copy.items.length);
    setSelectedId(null);
    setShowHint(false);
  };

  const scrollToIce = () => {
    if (onNavigateToContacts) {
      onNavigateToContacts();
    } else {
      soundFX.playClick();
      document.getElementById('ice-card')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div id="riddle" className="scroll-mt-24 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-purple-600 dark:text-purple-300 mb-2">
            {copy.kicker}
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
            {copy.title}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5">{copy.subtitle}</p>
        </div>

        <div className="flex items-center gap-2 no-print shrink-0">
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              setShowHint((prev) => !prev);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-purple-400 dark:hover:border-purple-400 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Lightbulb className="w-3.5 h-3.5 text-purple-500 dark:text-purple-300" />
            {copy.hintButton}
          </button>

          <button
            type="button"
            onClick={handleNextRiddle}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-purple-400 dark:hover:border-purple-400 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            {copy.nextButton}
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-[#0E1324]/90 p-6 sm:p-8 space-y-6">
        <div className="flex items-start gap-3">
          <HelpCircle className="w-5 h-5 text-purple-600 dark:text-purple-300 mt-0.5 shrink-0" />
          <div className="space-y-2">
            <p className="text-base sm:text-lg font-semibold leading-snug text-slate-900 dark:text-white">
              {currentRiddle.question}
            </p>
            {showHint && (
              <p className="text-xs sm:text-sm text-purple-700 dark:text-purple-300">
                {currentRiddle.hint}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {currentRiddle.options.map((opt) => {
            const isSelected = selectedId === opt.id;
            let stateClasses =
              'border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/60 text-slate-800 dark:text-slate-200 hover:border-purple-400 dark:hover:border-purple-400';

            if (isSelected && opt.correct) {
              stateClasses =
                'border-emerald-500/80 bg-emerald-50/80 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-100';
            } else if (isSelected && !opt.correct) {
              stateClasses =
                'border-amber-400/80 bg-amber-50/80 dark:bg-amber-950/30 text-amber-950 dark:text-amber-100';
            }

            return (
              <button
                key={opt.id}
                type="button"
                onClick={(e) => handleSelect(opt.id, opt.correct, e)}
                className={`text-left p-4 rounded-xl border text-sm font-medium leading-snug transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 ${stateClasses}`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {selectedOption && (
          <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-2.5 text-sm">
              {selectedOption.correct && (
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              )}
              <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                {selectedOption.correct && (
                  <strong className="font-semibold text-emerald-600 dark:text-emerald-400 mr-1.5">
                    {copy.solvedBadge}
                  </strong>
                )}
                {selectedOption.feedback}
              </p>
            </div>

            {selectedOption.correct && (
              <button
                type="button"
                onClick={scrollToIce}
                className="no-print inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-purple-600 hover:bg-purple-500 text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copy.goToIceCta}
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
