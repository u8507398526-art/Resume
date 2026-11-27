import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import {
  ArrowDownRight,
  Laugh,
  Mail,
  MessageCircle,
  Moon,
  Send,
  Snowflake,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  AVATAR_SRC,
  CONTACT_ACTIONS,
  RESUME_BY_LANG,
  type ContactAction,
  type Language,
  type SectionId,
  type TimelineCategory,
} from './data/resumeData';
import { SnowCanvas, triggerFxBurst, triggerSnowGlobeSwirl } from './components/SnowCanvas';
import { TiltCard } from './components/TiltCard';
import { TypewriterHeading } from './components/TypewriterHeading';
import { PortfolioFlipCard } from './components/PortfolioFlipCard';
import { EmployerRiddle } from './components/EmployerRiddle';
import { IceScratchCard } from './components/IceScratchCard';
import { PeekingAvatar } from './components/PeekingAvatar';
import { StarCursor } from './components/StarCursor';
import { ScrollReveal } from './components/ScrollReveal';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { PageCurlTransition, type PageCurlState } from './components/PageCurlTransition';
import { HumorPopup } from './components/HumorPopup';
import { soundFX } from './utils/soundEffects';

const LANG_OPTIONS: { id: Language; label: string }[] = [
  { id: 'uk', label: 'UA' },
  { id: 'pl', label: 'PL' },
  { id: 'en', label: 'EN' },
];

const OBSERVED_SECTIONS: SectionId[] = [
  'top',
  'skills',
  'portfolio',
  'education',
  'experience',
  'riddle',
  'contacts',
];

function QuickContactIcon({ id }: { id: ContactAction['id'] }) {
  if (id === 'whatsapp') return <MessageCircle className="w-3.5 h-3.5 text-emerald-500" />;
  if (id === 'telegram') return <Send className="w-3.5 h-3.5 text-sky-500" />;
  return <Mail className="w-3.5 h-3.5 text-purple-500 dark:text-purple-300" />;
}

export default function App() {
  const [lang, setLang] = useState<Language>('uk');
  const [isDark, setIsDark] = useState(true);
  const [snowEnabled, setSnowEnabled] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [activeFilter, setActiveFilter] = useState<TimelineCategory>('all');
  const [activeSection, setActiveSection] = useState<SectionId>('top');
  const [iceMelted, setIceMelted] = useState(false);
  const [pageCurl, setPageCurl] = useState<PageCurlState | null>(null);
  const [humorOpen, setHumorOpen] = useState(false);
  const [jokeIndex, setJokeIndex] = useState(0);
  const [snowQuoteIndex, setSnowQuoteIndex] = useState<number | null>(null);
  const [themeWave, setThemeWave] = useState<{
    key: number;
    x: number;
    y: number;
    diameter: number;
    toDark: boolean;
  } | null>(null);

  const curlScrollTimerRef = useRef<number | undefined>(undefined);
  const curlClearTimerRef = useRef<number | undefined>(undefined);
  const themeWaveTimerRef = useRef<number | undefined>(undefined);
  const snowQuoteTimerRef = useRef<number | undefined>(undefined);
  const humorInteractedRef = useRef(false);

  const data = RESUME_BY_LANG[lang];

  useEffect(() => {
    soundFX.setEnabled(soundEnabled);
  }, [soundEnabled]);

  // Gently show the Humor card once after ~22 seconds of reading if not manually opened yet
  useEffect(() => {
    const humorTimer = window.setTimeout(() => {
      if (!humorInteractedRef.current) {
        humorInteractedRef.current = true;
        setHumorOpen(true);
      }
    }, 22000);

    return () => {
      window.clearTimeout(humorTimer);
      window.clearTimeout(curlScrollTimerRef.current);
      window.clearTimeout(curlClearTimerRef.current);
      window.clearTimeout(themeWaveTimerRef.current);
      window.clearTimeout(snowQuoteTimerRef.current);
    };
  }, []);

  // Sync dark class and lang attribute on <html>
  useEffect(() => {
    const root = document.documentElement;
    root.lang = data.htmlLang;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark, data.htmlLang]);

  // Scroll spy for smart avatar comments & active nav highlight
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries.length > 0) {
          const id = visibleEntries[0].target.id as SectionId;
          if (OBSERVED_SECTIONS.includes(id)) {
            setActiveSection(id);
          }
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.15, 0.4, 0.7],
      },
    );

    OBSERVED_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const filteredTimeline = useMemo(() => {
    if (activeFilter === 'all') return data.timeline;
    return data.timeline.filter((item) => item.category === activeFilter);
  }, [activeFilter, data.timeline]);

  // Physical Page Curl transition between sections
  const navigateWithPageCurl = useCallback((targetId: string, label: string) => {
    const el = document.getElementById(targetId);
    if (!el) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      el.scrollIntoView({ behavior: 'auto', block: 'start' });
      return;
    }

    const targetTop = el.getBoundingClientRect().top + window.scrollY;
    const direction: 'forward' | 'backward' = targetTop >= window.scrollY - 20 ? 'forward' : 'backward';

    window.clearTimeout(curlScrollTimerRef.current);
    window.clearTimeout(curlClearTimerRef.current);

    soundFX.playPageTurn();
    setPageCurl({
      key: Date.now(),
      direction,
      label,
    });

    // Jump smoothly right as the curled page sweeps past center
    curlScrollTimerRef.current = window.setTimeout(() => {
      if (targetId === 'top') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else {
        el.scrollIntoView({ behavior: 'auto', block: targetId === 'ice-card' ? 'center' : 'start' });
      }
    }, 220);

    curlClearTimerRef.current = window.setTimeout(() => {
      setPageCurl(null);
    }, 700);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: SectionId,
    label: string,
  ) => {
    e.preventDefault();
    navigateWithPageCurl(targetId, label);
  };

  const scrollToContacts = (e?: React.MouseEvent<HTMLButtonElement>) => {
    if (e) {
      triggerFxBurst(e.clientX, e.clientY, 16);
    }
    navigateWithPageCurl('ice-card', data.nav.contacts);
  };

  // Smooth circular shading-wave theme toggle expanding outward from the cursor
  const handleToggleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
    const nextDark = !isDark;
    soundFX.playThemeSwitch(nextDark);

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX > 0 ? e.clientX : rect.left + rect.width / 2;
    const y = e.clientY > 0 ? e.clientY : rect.top + rect.height / 2;

    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setIsDark(nextDark);
      return;
    }

    // Launch soft radial shading wave expanding from the click origin
    window.clearTimeout(themeWaveTimerRef.current);
    setThemeWave({
      key: Date.now(),
      x,
      y,
      diameter: Math.ceil(maxRadius * 2.15),
      toDark: nextDark,
    });
    themeWaveTimerRef.current = window.setTimeout(() => {
      setThemeWave(null);
    }, 700);

    const applyThemeDom = () => {
      const root = document.documentElement;
      if (nextDark) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
      flushSync(() => {
        setIsDark(nextDark);
      });
    };

    const docWithTransition = document as Document & {
      startViewTransition?: (callback: () => void) => {
        ready: Promise<void>;
      };
    };

    if (typeof docWithTransition.startViewTransition === 'function') {
      const transition = docWithTransition.startViewTransition(applyThemeDom);
      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${maxRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 640,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              pseudoElement: '::view-transition-new(root)',
            },
          );
        })
        .catch(() => {
          // Graceful fallback if transition was skipped
        });
    } else {
      // Smooth fallback on browsers without View Transitions API
      window.setTimeout(() => {
        setIsDark(nextDark);
      }, 140);
    }
  };

  const handleShakeSnowGlobe = (e: React.MouseEvent<HTMLButtonElement>) => {
    soundFX.playSnowGlobeShake();
    triggerSnowGlobeSwirl();
    triggerFxBurst(e.clientX, e.clientY, 20);

    setSnowQuoteIndex((prev) => (prev === null ? 0 : (prev + 1) % data.snowGlobe.quotes.length));
    window.clearTimeout(snowQuoteTimerRef.current);
    snowQuoteTimerRef.current = window.setTimeout(() => {
      setSnowQuoteIndex(null);
    }, 4200);
  };

  const handleToggleHumor = () => {
    humorInteractedRef.current = true;
    soundFX.playClick();
    setHumorOpen((prev) => !prev);
  };

  const navItems: { id: SectionId; label: string }[] = [
    { id: 'skills', label: data.nav.skills },
    { id: 'portfolio', label: data.nav.portfolio },
    { id: 'education', label: data.nav.education },
    { id: 'experience', label: data.nav.experience },
    { id: 'contacts', label: data.nav.contacts },
  ];

  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-[#070913] text-slate-900 dark:text-slate-100 transition-colors duration-500">
      {/* Background Falling Snowflakes & Interactive Sparkle FX Canvases */}
      <SnowCanvas snowEnabled={snowEnabled} isDark={isDark} />

      {/* Custom Star-Trail Cursor (Desktop fine-pointer only) */}
      <StarCursor isDark={isDark} />

      {/* Physical Page Curl Section Transition Overlay */}
      <PageCurlTransition curl={pageCurl} isDark={isDark} />

      {/* Radial Shading Wave Expanding from Cursor on Theme Toggle */}
      {themeWave && (
        <div
          key={themeWave.key}
          aria-hidden="true"
          className="no-print fixed inset-0 pointer-events-none z-[58] overflow-hidden"
        >
          <div
            className="theme-shade-wave absolute rounded-full"
            style={{
              left: `${themeWave.x}px`,
              top: `${themeWave.y}px`,
              width: `${themeWave.diameter}px`,
              height: `${themeWave.diameter}px`,
              background: themeWave.toDark
                ? 'radial-gradient(circle, transparent 42%, rgba(168, 85, 247, 0.24) 76%, rgba(7, 9, 19, 0.55) 100%)'
                : 'radial-gradient(circle, transparent 42%, rgba(192, 132, 252, 0.22) 76%, rgba(248, 250, 252, 0.55) 100%)',
            }}
          />
        </div>
      )}

      {/* Floating inspiring winter quote toast from Snow Globe */}
      {snowQuoteIndex !== null && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed top-20 left-1/2 -translate-x-1/2 z-40 max-w-md w-[calc(100vw-2rem)] px-4 py-3 rounded-2xl border border-purple-300/60 dark:border-purple-400/40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-xl text-center text-xs sm:text-sm font-medium text-slate-800 dark:text-purple-100 pointer-events-none"
        >
          {data.snowGlobe.quotes[snowQuoteIndex % data.snowGlobe.quotes.length]}
        </div>
      )}

      {/* Subtle top ambient radial wash */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none fixed inset-x-0 top-0 h-[420px] z-0 opacity-70 dark:opacity-100"
        style={{
          background: isDark
            ? 'radial-gradient(60% 70% at 50% 0%, rgba(147, 51, 234, 0.16), transparent 72%)'
            : 'radial-gradient(60% 70% at 50% 0%, rgba(168, 85, 247, 0.09), transparent 72%)',
        }}
      />

      {/* Top Navigation Bar (Strict 3-Zone Contract) */}
      <header className="no-print sticky top-0 z-30 backdrop-blur-md bg-slate-50/80 dark:bg-[#070913]/80 border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => handleNavClick(e, 'top', data.hero.name)}
            className="font-display text-lg font-semibold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
          >
            {data.hero.name}
          </a>

          <nav
            aria-label="Основна навігація"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300"
          >
            {navItems.map((nav) => {
              const isActive = activeSection === nav.id;
              return (
                <a
                  key={nav.id}
                  href={`#${nav.id}`}
                  onClick={(e) => handleNavClick(e, nav.id, nav.label)}
                  className={`transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-purple-600 dark:text-purple-300'
                      : 'hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  {nav.label}
                </a>
              );
            })}
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={scrollToContacts}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-purple-600 hover:bg-purple-500 text-white transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            >
              {data.nav.contactCta}
              <ArrowDownRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
        <ScrollProgressBar recalcDep={`${activeFilter}-${lang}`} />
      </header>

      {/* Main Resume Content */}
      <main className="relative z-10 max-w-6xl mx-auto px-6 pt-10 pb-28 sm:pt-14 space-y-24">
        {/* Section 1: Hero — Controls Toolbar, Name, Quick Contact Buttons, Exact Bio & 3D Portrait */}
        <section id="top" className="scroll-mt-24 space-y-8">
          {/* Interactive Controls Bar (Language Switcher UA/PL/EN + Theme + Snowflakes + Sound) */}
          <div className="no-print flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200/80 dark:border-slate-800/80">
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
            >
              {LANG_OPTIONS.map((opt) => {
                const active = lang === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      soundFX.playClick();
                      setLang(opt.id);
                    }}
                    aria-pressed={active}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white dark:bg-purple-600 text-slate-900 dark:text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleToggleTheme}
                className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 text-slate-700 dark:text-slate-200 hover:border-purple-400 dark:hover:border-purple-500/60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {isDark ? (
                  <Sun className="w-3.5 h-3.5 text-purple-300" />
                ) : (
                  <Moon className="w-3.5 h-3.5 text-purple-600" />
                )}
                {isDark ? data.hero.lightTheme : data.hero.darkTheme}
              </button>

              <button
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  setSnowEnabled((prev) => !prev);
                }}
                aria-pressed={snowEnabled}
                className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  snowEnabled
                    ? 'border-purple-300 dark:border-purple-500/50 bg-purple-50/70 dark:bg-purple-950/40 text-purple-700 dark:text-purple-200'
                    : 'border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 text-slate-600 dark:text-slate-400'
                }`}
              >
                <Snowflake className="w-3.5 h-3.5" />
                {snowEnabled ? data.hero.snowOn : data.hero.snowOff}
              </button>

              <button
                type="button"
                onClick={() => {
                  const next = !soundEnabled;
                  soundFX.setEnabled(next);
                  setSoundEnabled(next);
                  if (next) soundFX.playClick();
                }}
                aria-pressed={soundEnabled}
                className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  soundEnabled
                    ? 'border-purple-300 dark:border-purple-500/50 bg-purple-50/70 dark:bg-purple-950/40 text-purple-700 dark:text-purple-200'
                    : 'border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 text-slate-600 dark:text-slate-400'
                }`}
              >
                {soundEnabled ? (
                  <Volume2 className="w-3.5 h-3.5" />
                ) : (
                  <VolumeX className="w-3.5 h-3.5" />
                )}
                {soundEnabled ? data.hero.soundOn : data.hero.soundOff}
              </button>

              <button
                type="button"
                onClick={handleShakeSnowGlobe}
                className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 text-slate-700 dark:text-slate-200 hover:border-purple-400 dark:hover:border-purple-500/60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5 text-purple-500 dark:text-purple-300" />
                {data.snowGlobe.buttonLabel}
              </button>

              <button
                type="button"
                onClick={handleToggleHumor}
                aria-expanded={humorOpen}
                className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  humorOpen
                    ? 'border-purple-400 dark:border-purple-400 bg-purple-50/80 dark:bg-purple-950/50 text-purple-700 dark:text-purple-200'
                    : 'border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 text-slate-700 dark:text-slate-200 hover:border-purple-400 dark:hover:border-purple-500/60'
                }`}
              >
                <Laugh className="w-3.5 h-3.5 text-purple-500 dark:text-purple-300" />
                {data.humor.buttonLabel}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {/* Left Column */}
            <div className="lg:col-span-8 flex flex-col justify-between gap-8">
              <div className="space-y-6">
                <TypewriterHeading
                  key={lang}
                  text={data.hero.name}
                  className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.08] text-slate-900 dark:text-white"
                />

                {/* Exact Contact Line from CV */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-medium text-slate-700 dark:text-slate-300">
                  <a
                    href="tel:+380975089011"
                    className="font-mono-tabular hover:text-purple-600 dark:hover:text-purple-300 transition-colors"
                  >
                    +380 97 508 90 11
                  </a>
                  <span className="text-slate-500 dark:text-slate-400">
                    (WhatsApp/Telegram:{' '}
                    <a
                      href="https://t.me/Tristan_81"
                      target="_blank"
                      rel="noreferrer"
                      className="text-slate-700 dark:text-slate-200 hover:text-purple-600 dark:hover:text-purple-300 transition-colors"
                    >
                      @Tristan_81
                    </a>
                    )
                  </span>
                  <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">
                    |
                  </span>
                  <a
                    href="mailto:gurtowaia.n@gmail.com"
                    className="hover:text-purple-600 dark:hover:text-purple-300 transition-colors"
                  >
                    gurtowaia.n@gmail.com
                  </a>
                </div>

                {/* One-Click Quick Contact Buttons (WhatsApp / Telegram / Email) */}
                <div className="no-print flex flex-wrap items-center gap-2.5">
                  <span className="text-xs text-slate-500 dark:text-slate-400 mr-1">
                    {data.hero.quickContactLabel}
                  </span>
                  {CONTACT_ACTIONS.map((contact) => (
                    <a
                      key={contact.id}
                      href={contact.href}
                      target={contact.href.startsWith('http') ? '_blank' : undefined}
                      rel={contact.href.startsWith('http') ? 'noreferrer' : undefined}
                      onClick={() => soundFX.playClick()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-800 bg-white/85 dark:bg-slate-900/75 text-slate-800 dark:text-slate-200 hover:border-purple-400 dark:hover:border-purple-400 transition-colors whitespace-nowrap shrink-0"
                    >
                      <QuickContactIcon id={contact.id} />
                      {contact.label}
                    </a>
                  ))}
                </div>

                {/* Exact Додаткова інформація */}
                <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 max-w-2xl">
                  <strong className="font-semibold text-slate-900 dark:text-white">
                    {data.hero.additionalInfoLabel}
                  </strong>{' '}
                  {data.hero.additionalInfo}
                </p>

                {/* Exact Професійне резюме */}
                <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80 space-y-2.5 max-w-2xl">
                  <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white">
                    {data.hero.summaryTitle}
                  </h2>
                  <p className="text-base leading-relaxed text-slate-700 dark:text-slate-200">
                    {data.hero.summaryText}
                  </p>
                </div>
              </div>

              {/* Primary CTA */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2 no-print">
                <button
                  type="button"
                  onClick={scrollToContacts}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-xl bg-slate-900 dark:bg-purple-600 text-white hover:bg-slate-800 dark:hover:bg-purple-500 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                >
                  {data.hero.meltContactsCta}
                  <ArrowDownRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Column: Interactive 3D Portrait Frame */}
            <div className="lg:col-span-4">
              <TiltCard className="h-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/85 dark:bg-[#0E1324]/90 p-6 sm:p-8 flex flex-col items-center justify-between gap-6">
                <div className="w-full flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>{data.hero.portraitTopLeft}</span>
                  <span className="font-mono-tabular">{data.hero.portraitTopRight}</span>
                </div>

                <div className="relative flex items-center justify-center py-2">
                  <div
                    aria-hidden="true"
                    className="absolute w-44 h-44 rounded-full bg-purple-500/25 dark:bg-fuchsia-500/30 blur-3xl"
                  />
                  <img
                    src={AVATAR_SRC}
                    alt={data.avatar.ariaLabel}
                    referrerPolicy="no-referrer"
                    className="relative w-44 sm:w-48 h-auto object-contain drop-shadow-[0_14px_28px_rgba(168,85,247,0.35)] select-none"
                  />
                </div>

                <div className="w-full pt-4 border-t border-slate-200/80 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 text-center">
                  {data.hero.portraitBottom}
                </div>
              </TiltCard>
            </div>
          </div>
        </section>

        {/* Section 2: Ключові навички */}
        <section id="skills" className="scroll-mt-24">
          <ScrollReveal className="space-y-8">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
              {data.sections.skillsTitle}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 pt-2">
              {data.skills.map((group, idx) => (
                <ScrollReveal
                  key={group.title}
                  delayMs={Math.min(idx * 65, 260)}
                  offsetY={16}
                  className="pb-6 border-b border-slate-200/80 dark:border-slate-800/80 space-y-2"
                >
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                    {group.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                    {group.description}
                  </p>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>
        </section>

        {/* Section 3: Портфоліо та Проєкти */}
        <section id="portfolio" className="scroll-mt-24">
          <ScrollReveal className="space-y-8">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
              {data.sections.portfolioTitle}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {data.portfolio.map((item, idx) => (
                <ScrollReveal key={item.id} delayMs={idx * 90} offsetY={20}>
                  <PortfolioFlipCard
                    item={item}
                    hoverHint={data.sections.portfolioHoverHint}
                    openLinkLabel={data.sections.openLink}
                  />
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>
        </section>

        {/* Section 4: Освіта */}
        <section id="education" className="scroll-mt-24">
          <ScrollReveal className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
              {data.sections.educationTitle}
            </h2>

            <div className="py-6 border-t border-b border-slate-200/80 dark:border-slate-800/80 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8">
              <div className="lg:col-span-3">
                <p className="font-mono-tabular text-sm font-medium text-purple-600 dark:text-purple-300">
                  {data.education.year}
                </p>
              </div>
              <div className="lg:col-span-9 space-y-1.5">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {data.education.institution}
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300">
                  {data.education.specialty}
                </p>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* Section 5: Досвід роботи (ALL 13 entries with filter tabs) */}
        <section id="experience" className="scroll-mt-24 space-y-8">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
              {data.sections.experienceTitle}
            </h2>

            <div
              role="tablist"
              aria-label={data.sections.experienceTitle}
              className="no-print inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
            >
              {data.filters.map((tab) => {
                const active = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      soundFX.playClick();
                      setActiveFilter(tab.id);
                    }}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white dark:bg-purple-600 text-slate-900 dark:text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </ScrollReveal>

          <div className="divide-y divide-slate-200/80 dark:divide-slate-800/80 border-t border-b border-slate-200/80 dark:border-slate-800/80">
            {filteredTimeline.map((item) => (
              <ScrollReveal key={item.id} offsetY={18}>
                <article className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8">
                  <div className="lg:col-span-4 space-y-1.5">
                    <p className="font-mono-tabular text-xs font-medium text-purple-600 dark:text-purple-300">
                      {item.period}
                    </p>
                    <p className="text-base font-semibold text-slate-900 dark:text-white">
                      {item.company}
                    </p>
                  </div>

                  <div className="lg:col-span-8 space-y-3">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                      {item.role}
                    </h3>
                    <ul className="space-y-2 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.duties.map((duty) => (
                        <li key={duty} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2.5 w-1.5 h-1.5 rounded-full bg-purple-500/80 shrink-0"
                          />
                          <span>{duty}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Section 6: Interactive Employer Riddle */}
        <section className="no-print">
          <ScrollReveal>
            <EmployerRiddle
              lang={lang}
              onNavigateToContacts={() => navigateWithPageCurl('ice-card', data.nav.contacts)}
            />
          </ScrollReveal>
        </section>

        {/* Section 7: Interactive Ice Scratch Card Contacts (3 contact buttons only) */}
        <section id="contacts" className="scroll-mt-24">
          <ScrollReveal>
            <IceScratchCard iceMelted={iceMelted} onMeltedChange={setIceMelted} lang={lang} />
          </ScrollReveal>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="relative z-10 border-t border-slate-200/80 dark:border-slate-800/80 py-8">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-center sm:justify-between text-xs text-slate-500 dark:text-slate-400">
          <p>{data.sections.footerLabel}</p>
        </div>
      </footer>

      {/* Non-intrusive Humor Break Popup Card */}
      <HumorPopup
        lang={lang}
        open={humorOpen}
        jokeIndex={jokeIndex}
        onClose={() => {
          humorInteractedRef.current = true;
          setHumorOpen(false);
        }}
        onNext={() => setJokeIndex((prev) => (prev + 1) % data.humor.jokes.length)}
      />

      {/* Alternating Left / Right Scroll-Aware Peeking Greeting Avatar */}
      <PeekingAvatar
        iceMelted={iceMelted}
        lang={lang}
        activeSection={activeSection}
        onNavigateToContacts={() => navigateWithPageCurl('ice-card', data.nav.contacts)}
      />
    </div>
  );
}
