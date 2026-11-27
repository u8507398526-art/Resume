export interface PageCurlState {
  key: number;
  direction: 'forward' | 'backward';
  label: string;
}

interface PageCurlTransitionProps {
  curl: PageCurlState | null;
  isDark: boolean;
}

export function PageCurlTransition({ curl, isDark }: PageCurlTransitionProps) {
  if (!curl) return null;

  const isForward = curl.direction === 'forward';

  return (
    <div
      key={curl.key}
      aria-hidden="true"
      className="no-print fixed inset-0 pointer-events-none z-[55] overflow-hidden"
    >
      {/* Subtle depth shadow backdrop as the physical page peels across */}
      <div
        className="page-curl-backdrop absolute inset-0"
        style={{
          background: isDark
            ? 'radial-gradient(circle at 75% 75%, rgba(168, 85, 247, 0.16), rgba(3, 5, 14, 0.48) 70%)'
            : 'radial-gradient(circle at 75% 75%, rgba(147, 51, 234, 0.1), rgba(15, 23, 42, 0.16) 70%)',
        }}
      />

      {/* Curled physical page sheet sweeping diagonally across the viewport */}
      <div
        className={`absolute -inset-[12%] ${
          isForward ? 'page-curl-forward' : 'page-curl-backward'
        }`}
      >
        {/* Main curled page body with realistic paper-sheen highlight and folded crease */}
        <div
          className="relative w-full h-full rounded-[44px] border border-purple-300/35 dark:border-purple-400/25 overflow-hidden"
          style={{
            background: isDark
              ? isForward
                ? 'linear-gradient(125deg, #1b223d 0%, #12172b 36%, #24193f 56%, #0c1020 100%)'
                : 'linear-gradient(235deg, #1b223d 0%, #12172b 36%, #24193f 56%, #0c1020 100%)'
              : isForward
                ? 'linear-gradient(125deg, #ffffff 0%, #f5f3ff 42%, #e9d5ff 58%, #f8fafc 100%)'
                : 'linear-gradient(235deg, #ffffff 0%, #f5f3ff 42%, #e9d5ff 58%, #f8fafc 100%)',
            boxShadow: isDark
              ? isForward
                ? '-36px 24px 80px rgba(0, 0, 0, 0.72), inset 18px 0 36px rgba(216, 180, 254, 0.16)'
                : '36px 24px 80px rgba(0, 0, 0, 0.72), inset -18px 0 36px rgba(216, 180, 254, 0.16)'
              : isForward
                ? '-30px 20px 64px rgba(15, 23, 42, 0.25), inset 18px 0 32px rgba(255, 255, 255, 0.9)'
                : '30px 20px 64px rgba(15, 23, 42, 0.25), inset -18px 0 32px rgba(255, 255, 255, 0.9)',
          }}
        >
          {/* Bright cylindrical highlight along the curling spine */}
          <div
            className="absolute inset-y-0 w-24 sm:w-36"
            style={{
              left: isForward ? '0' : undefined,
              right: isForward ? undefined : '0',
              background: isDark
                ? isForward
                  ? 'linear-gradient(90deg, rgba(233, 213, 255, 0.22) 0%, rgba(168, 85, 247, 0.08) 45%, transparent 100%)'
                  : 'linear-gradient(270deg, rgba(233, 213, 255, 0.22) 0%, rgba(168, 85, 247, 0.08) 45%, transparent 100%)'
                : isForward
                  ? 'linear-gradient(90deg, rgba(255, 255, 255, 0.95) 0%, rgba(192, 132, 252, 0.16) 45%, transparent 100%)'
                  : 'linear-gradient(270deg, rgba(255, 255, 255, 0.95) 0%, rgba(192, 132, 252, 0.16) 45%, transparent 100%)',
            }}
          />

          {/* Subtle section title embossed lightly on the turning sheet */}
          <div className="absolute inset-0 flex items-center justify-center px-8">
            <span className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900/55 dark:text-purple-100/55">
              {curl.label}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
