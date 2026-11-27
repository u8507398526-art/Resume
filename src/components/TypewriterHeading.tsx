import { useEffect, useState } from 'react';

interface TypewriterHeadingProps {
  text: string;
  className?: string;
}

export function TypewriterHeading({ text, className = '' }: TypewriterHeadingProps) {
  const [displayedCount, setDisplayedCount] = useState(0);
  const [showCaret, setShowCaret] = useState(true);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayedCount(text.length);
      setShowCaret(false);
      return;
    }

    setDisplayedCount(0);
    setShowCaret(true);

    let index = 0;
    let hideCaretTimer: number | undefined;

    const startTimer = window.setTimeout(() => {
      const interval = window.setInterval(() => {
        index += 1;
        setDisplayedCount(index);

        if (index >= text.length) {
          window.clearInterval(interval);
          // Let the caret blink softly for a moment after typing finishes, then fade out
          hideCaretTimer = window.setTimeout(() => {
            setShowCaret(false);
          }, 2600);
        }
      }, 85);

      cleanupInterval = () => window.clearInterval(interval);
    }, 180);

    let cleanupInterval: (() => void) | undefined;

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(hideCaretTimer);
      cleanupInterval?.();
    };
  }, [text]);

  const visibleText = text.slice(0, displayedCount);
  const remainingText = text.slice(displayedCount);

  return (
    <h1
      aria-label={text}
      className={className}
      style={{ textWrap: 'balance' }}
    >
      <span aria-hidden="true">
        {visibleText}
        {showCaret && (
          <span className="no-print typewriter-caret inline-block w-[3px] h-[0.86em] ml-1 align-[-0.08em] rounded-full bg-purple-500 dark:bg-purple-400" />
        )}
        {/* Invisible remainder preserves exact layout height with zero jump */}
        {remainingText && <span className="invisible select-none">{remainingText}</span>}
      </span>
      <span className="sr-only">{text}</span>
    </h1>
  );
}
