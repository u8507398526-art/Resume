import { useEffect, useRef, useState } from 'react';
import {
  AVATAR_SRC,
  RESUME_BY_LANG,
  type Language,
  type SectionId,
} from '../data/resumeData';
import { triggerFxBurst } from './SnowCanvas';
import { soundFX } from '../utils/soundEffects';

interface PeekingAvatarProps {
  iceMelted: boolean;
  lang: Language;
  activeSection: SectionId;
  onNavigateToContacts?: () => void;
}

type Side = 'right' | 'left';

export function PeekingAvatar({
  iceMelted,
  lang,
  activeSection,
  onNavigateToContacts,
}: PeekingAvatarProps) {
  const avatarCopy = RESUME_BY_LANG[lang].avatar;

  const [side, setSide] = useState<Side>('right');
  const [visible, setVisible] = useState(false);
  const [bubbleText, setBubbleText] = useState(avatarCopy.sectionMessages.top);
  const [imgFailed, setImgFailed] = useState(false);
  const [iceInviteActive, setIceInviteActive] = useState(false);

  const isHoveredRef = useRef(false);
  const iceMeltedRef = useRef(iceMelted);
  const iceInviteRef = useRef(false);
  const langRef = useRef<Language>(lang);
  const activeSectionRef = useRef<SectionId>(activeSection);
  const sideRef = useRef<Side>('right');
  const visibleRef = useRef(false);
  const clickIndexRef = useRef(0);
  const prevSectionRef = useRef<SectionId>(activeSection);

  useEffect(() => {
    langRef.current = lang;
    // Update current bubble text immediately on language change
    if (iceInviteRef.current && !iceMeltedRef.current) {
      setBubbleText(RESUME_BY_LANG[lang].avatar.thirtySecInvite);
    } else {
      setBubbleText(RESUME_BY_LANG[lang].avatar.sectionMessages[activeSectionRef.current]);
    }
  }, [lang]);

  useEffect(() => {
    iceMeltedRef.current = iceMelted;
    if (iceMelted && iceInviteRef.current) {
      iceInviteRef.current = false;
      setIceInviteActive(false);
      setBubbleText(RESUME_BY_LANG[langRef.current].avatar.meltedCelebrate);
      visibleRef.current = true;
      setVisible(true);
    }
  }, [iceMelted]);

  // Smart scroll reaction: update speech bubble to match the active section
  useEffect(() => {
    activeSectionRef.current = activeSection;
    if (prevSectionRef.current !== activeSection) {
      prevSectionRef.current = activeSection;
      if (iceInviteRef.current && !iceMeltedRef.current && activeSection === 'contacts') {
        setBubbleText(RESUME_BY_LANG[langRef.current].avatar.thirtySecInvite);
      } else {
        setBubbleText(RESUME_BY_LANG[langRef.current].avatar.sectionMessages[activeSection]);
      }
      // If hidden when user enters a new section, gently peek out from the opposite side
      if (!visibleRef.current) {
        const nextSide: Side = sideRef.current === 'right' ? 'left' : 'right';
        sideRef.current = nextSide;
        setSide(nextSide);
        window.requestAnimationFrame(() => {
          visibleRef.current = true;
          setVisible(true);
        });
      }
    }
  }, [activeSection]);

  // Alternating right -> hide -> left -> hide greeting cycle
  useEffect(() => {
    let mounted = true;
    let timerId: number | undefined;

    const schedule = (fn: () => void, ms: number) => {
      window.clearTimeout(timerId);
      timerId = window.setTimeout(() => {
        if (mounted) fn();
      }, ms);
    };

    const getContextualMessage = () => {
      const copy = RESUME_BY_LANG[langRef.current].avatar;
      if (iceInviteRef.current && !iceMeltedRef.current) {
        return copy.thirtySecInvite;
      }
      return copy.sectionMessages[activeSectionRef.current];
    };

    const showOnSide = (nextSide: Side, text: string, holdMs: number) => {
      sideRef.current = nextSide;
      setSide(nextSide);
      setBubbleText(text);

      window.requestAnimationFrame(() => {
        if (!mounted) return;
        visibleRef.current = true;
        setVisible(true);
        schedule(() => attemptHide(nextSide), holdMs);
      });
    };

    const attemptHide = (currentSide: Side) => {
      if (isHoveredRef.current) {
        schedule(() => attemptHide(currentSide), 1400);
        return;
      }

      visibleRef.current = false;
      setVisible(false);

      // Pause while completely hidden, then appear from the opposite side
      schedule(() => {
        const nextSide: Side = currentSide === 'right' ? 'left' : 'right';
        showOnSide(nextSide, getContextualMessage(), 4500);
      }, 2400);
    };

    // Initial appearance from the right side right after page load (350ms)
    schedule(() => {
      showOnSide('right', getContextualMessage(), 4500);
    }, 350);

    // 30-second ice invitation from original code
    const inviteTimer = window.setTimeout(() => {
      if (!mounted || iceMeltedRef.current) return;
      iceInviteRef.current = true;
      setIceInviteActive(true);
      const inviteSide: Side = sideRef.current === 'right' ? 'left' : 'right';
      showOnSide(inviteSide, RESUME_BY_LANG[langRef.current].avatar.thirtySecInvite, 5600);
    }, 30000);

    return () => {
      mounted = false;
      window.clearTimeout(timerId);
      window.clearTimeout(inviteTimer);
    };
  }, []);

  const handleAvatarInteraction = (clientX: number, clientY: number) => {
    soundFX.playAvatarChime();
    triggerFxBurst(clientX, clientY, 22);

    if (iceInviteActive && !iceMelted) {
      if (onNavigateToContacts) {
        onNavigateToContacts();
      } else {
        document.getElementById('ice-card')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    const replies = RESUME_BY_LANG[lang].avatar.clickReplies;
    clickIndexRef.current = (clickIndexRef.current + 1) % replies.length;
    setBubbleText(replies[clickIndexRef.current]);
  };

  const isRight = side === 'right';

  const containerTransform = visible
    ? isRight
      ? 'translate-x-2 sm:translate-x-1 rotate-[-4deg] opacity-100'
      : '-translate-x-2 sm:-translate-x-1 rotate-[4deg] opacity-100'
    : isRight
      ? 'translate-x-[120%] rotate-[14deg] opacity-0'
      : '-translate-x-[120%] rotate-[-14deg] opacity-0';

  return (
    <aside
      id="peeking-avatar-wrap"
      aria-live="polite"
      className={`no-print fixed bottom-5 sm:bottom-8 z-40 flex flex-col pointer-events-none transition-all duration-700 ease-out will-change-transform ${
        isRight ? 'right-0 items-end' : 'left-0 items-start'
      } ${containerTransform}`}
    >
      {/* Speech bubble */}
      <div
        id="avatar-bubble"
        className={`mb-1.5 px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md bg-white/90 dark:bg-slate-900/90 text-slate-800 dark:text-purple-200 border border-purple-300/60 dark:border-purple-400/40 shadow-lg transition-all duration-300 max-w-[235px] ${
          isRight ? 'mr-3 rounded-2xl rounded-br-sm text-right' : 'ml-3 rounded-2xl rounded-bl-sm text-left'
        }`}
      >
        {bubbleText}
      </div>

      {/* Interactive peeking head avatar */}
      <div
        id="avatar-interactive"
        role="button"
        tabIndex={visible ? 0 : -1}
        aria-label={avatarCopy.ariaLabel}
        title={avatarCopy.tooltip}
        onClick={(e) => handleAvatarInteraction(e.clientX, e.clientY)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            const rect = e.currentTarget.getBoundingClientRect();
            handleAvatarInteraction(rect.left + rect.width / 2, rect.top + rect.height / 2);
          }
        }}
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
        }}
        className={`relative group pointer-events-auto cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 rounded-full ${
          isRight ? 'mr-1 sm:mr-3' : 'ml-1 sm:ml-3'
        }`}
      >
        {/* Purple/fuchsia ambient neon glow behind avatar */}
        <div className="absolute inset-2 rounded-full bg-purple-500/30 dark:bg-fuchsia-500/35 blur-2xl group-hover:bg-fuchsia-400/50 transition-all duration-300 -z-10" />

        {!imgFailed ? (
          <img
            id="avatar-img"
            src={AVATAR_SRC}
            alt={avatarCopy.ariaLabel}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className={`${
              isRight ? 'avatar-bobbing' : 'avatar-bobbing-left'
            } w-24 sm:w-32 md:w-36 h-auto object-contain drop-shadow-[0_10px_22px_rgba(168,85,247,0.45)] select-none`}
          />
        ) : (
          <div
            id="avatar-svg-fallback"
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-purple-600 to-fuchsia-600 flex items-center justify-center text-white font-display text-2xl font-bold shadow-xl border border-purple-300/40"
          >
            НГ
          </div>
        )}
      </div>
    </aside>
  );
}
