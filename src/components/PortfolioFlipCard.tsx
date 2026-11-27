import { useState } from 'react';
import { ArrowUpRight, FolderOpen, PlayCircle, RotateCw } from 'lucide-react';
import type { PortfolioLink } from '../data/resumeData';
import { soundFX } from '../utils/soundEffects';

interface PortfolioFlipCardProps {
  item: PortfolioLink;
  hoverHint: string;
  openLinkLabel: string;
}

export function PortfolioFlipCard({
  item,
  hoverHint,
  openLinkLabel,
}: PortfolioFlipCardProps) {
  const [flipped, setFlipped] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const isYoutube = item.id.startsWith('yt-');

  return (
    <div
      className="flip-perspective flip-card h-[270px] sm:h-[285px]"
      data-flipped={flipped ? 'true' : 'false'}
      onMouseEnter={() => {
        soundFX.playCardFlip();
      }}
      onClick={() => {
        // Support tap-to-flip on touch devices while keeping desktop hover effortless
        if (window.matchMedia('(hover: none)').matches) {
          soundFX.playCardFlip();
          setFlipped((prev) => !prev);
        }
      }}
    >
      <div className="flip-inner rounded-2xl">
        {/* Front Face: Atmospheric Cover Artwork */}
        <div className="flip-face rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900">
          {!imgFailed ? (
            <img
              src={item.imageSrc}
              alt={item.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-slate-800 via-purple-950 to-slate-950 flex items-center justify-center">
              {isYoutube ? (
                <PlayCircle className="w-12 h-12 text-purple-300/80" />
              ) : (
                <FolderOpen className="w-12 h-12 text-purple-300/80" />
              )}
            </div>
          )}

          {/* Measured bottom contrast scrim for crisp WCAG AA legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10"
          />

          <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3">
            <div className="space-y-1">
              <p className="font-display text-xl font-semibold text-white leading-tight">
                {item.label}
              </p>
              <p className="text-xs text-slate-200/90 flex items-center gap-1.5">
                <RotateCw className="w-3 h-3 text-purple-300 shrink-0" />
                <span>{hoverHint}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Back Face: Direct Clickable Link Revealed on Hover / Flip */}
        <div className="flip-face flip-back rounded-2xl border border-purple-400/50 dark:border-purple-500/45 bg-white dark:bg-[#0E1324] p-6 flex flex-col justify-between gap-4 shadow-xl">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-purple-600 dark:text-purple-300">
                {isYoutube ? (
                  <PlayCircle className="w-4 h-4 shrink-0" />
                ) : (
                  <FolderOpen className="w-4 h-4 shrink-0" />
                )}
                {item.label}
              </span>
              <ArrowUpRight className="w-4 h-4 text-purple-500 dark:text-purple-300 shrink-0" />
            </div>

            <p className="text-sm font-medium text-slate-800 dark:text-slate-100 break-all leading-relaxed">
              {item.displayUrl}
            </p>
          </div>

          <a
            href={item.href}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => {
              e.stopPropagation();
              soundFX.playClick();
            }}
            className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 text-xs font-semibold rounded-xl bg-purple-600 hover:bg-purple-500 text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 whitespace-nowrap"
          >
            {openLinkLabel}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
