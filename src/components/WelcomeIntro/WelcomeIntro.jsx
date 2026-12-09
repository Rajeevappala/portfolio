import { useCallback, useEffect, useRef, useState } from 'react';
import './WelcomeIntro.css';

const HELLO_PATH_D = `M 54 152
  C 82 132, 114 82, 118 46
  C 120 32, 100 34, 94 56
  C 87 86, 84 128, 84 166
  C 87 136, 110 106, 136 108
  C 158 110, 156 138, 150 158
  C 148 168, 168 168, 196 146
  C 220 128, 236 112, 224 104
  C 210 96, 190 114, 194 142
  C 198 168, 228 170, 264 144
  C 296 118, 326 68, 328 44
  C 330 30, 306 32, 298 58
  C 288 94, 286 138, 296 158
  C 304 170, 326 166, 354 142
  C 386 116, 412 66, 414 42
  C 416 28, 392 32, 384 58
  C 374 94, 372 138, 382 158
  C 390 170, 414 166, 444 140
  C 456 128, 464 116, 476 108
  C 462 108, 448 124, 448 144
  C 448 166, 472 172, 492 158
  C 508 146, 510 116, 488 108
  C 476 104, 474 114, 486 120
  C 508 128, 542 122, 586 102`;

const STAGE = {
  WRITING: 'WRITING',
  HOLDING: 'HOLDING',
  FADING: 'FADING',
  COMPLETED: 'COMPLETED',
};

const STORAGE_KEY = 'rajeev_portfolio_welcome_seen';

// Play once per browser session; re-plays automatically in a new browser session
export function hasSeenWelcomeIntro() {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function markWelcomeSeen() {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, '1');
  } catch {
    // Ignore storage access errors in restricted environments
  }
}

export default function WelcomeIntro({ onRevealHero, onComplete }) {
  const [stage, setStage] = useState(STAGE.WRITING);
  const [reducedMotion, setReducedMotion] = useState(false);

  const stageRef = useRef(STAGE.WRITING);
  const holdTimerRef = useRef(null);
  const fadeTimerRef = useRef(null);
  const fallbackTimerRef = useRef(null);

  const onRevealHeroRef = useRef(onRevealHero);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onRevealHeroRef.current = onRevealHero;
    onCompleteRef.current = onComplete;
  }, [onRevealHero, onComplete]);

  const restoreScroll = useCallback(() => {
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
  }, []);

  const clearAllTimers = useCallback(() => {
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    if (fadeTimerRef.current) {
      clearTimeout(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
    if (fallbackTimerRef.current) {
      clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  }, []);

  const finishIntro = useCallback(() => {
    if (stageRef.current === STAGE.COMPLETED) return;
    stageRef.current = STAGE.COMPLETED;
    setStage(STAGE.COMPLETED);
    clearAllTimers();
    markWelcomeSeen();
    restoreScroll();
    onRevealHeroRef.current?.();
    onCompleteRef.current?.();
  }, [clearAllTimers, restoreScroll]);

  const startFadeOut = useCallback(
    (fadeMs = 500) => {
      if (stageRef.current === STAGE.FADING || stageRef.current === STAGE.COMPLETED) return;
      stageRef.current = STAGE.FADING;
      setStage(STAGE.FADING);
      markWelcomeSeen();
      if (holdTimerRef.current) {
        clearTimeout(holdTimerRef.current);
        holdTimerRef.current = null;
      }
      onRevealHeroRef.current?.();
      fadeTimerRef.current = setTimeout(() => {
        finishIntro();
      }, fadeMs);
    },
    [finishIntro]
  );

  const startHold = useCallback(
    (holdMs = 1000, fadeMs = 500) => {
      if (stageRef.current !== STAGE.WRITING) return;
      stageRef.current = STAGE.HOLDING;
      setStage(STAGE.HOLDING);
      holdTimerRef.current = setTimeout(() => {
        startFadeOut(fadeMs);
      }, holdMs);
    },
    [startFadeOut]
  );

  useEffect(() => {
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(prefersReduced);

    if (prefersReduced) {
      stageRef.current = STAGE.HOLDING;
      setStage(STAGE.HOLDING);
      holdTimerRef.current = setTimeout(() => {
        startFadeOut(400);
      }, 800);
    }

    // Safe fallback ensures the portfolio always becomes visible if animationend never fires
    fallbackTimerRef.current = setTimeout(() => {
      finishIntro();
    }, 6500);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        startFadeOut(350);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearAllTimers();
      window.removeEventListener('keydown', handleKeyDown);
      restoreScroll();
    };
  }, [clearAllTimers, finishIntro, restoreScroll, startFadeOut]);

  const handleAnimationEnd = (e) => {
    if (e.animationName !== 'welcomeDraw') return;
    // 3000ms writing finished -> hold completed text for 1000ms -> fade 500ms
    startHold(1000, 500);
  };

  const handleTransitionEnd = (e) => {
    if (e.target !== e.currentTarget || e.propertyName !== 'opacity') return;
    if (stageRef.current === STAGE.FADING) {
      finishIntro();
    }
  };

  const stageClass =
    stage === STAGE.HOLDING
      ? 'welcome-intro--holding'
      : stage === STAGE.FADING
        ? 'welcome-intro--fading'
        : '';

  return (
    <div
      className={`welcome-intro ${stageClass} ${
        reducedMotion ? 'welcome-intro--reduced' : ''
      }`}
      data-stage={stage}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome"
      onClick={() => startFadeOut(350)}
      onTransitionEnd={handleTransitionEnd}
    >
      <svg
        className="welcome-intro-svg"
        viewBox="0 0 640 240"
        width="340"
        height="128"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="welcomeBlueMain" x1="6%" y1="15%" x2="94%" y2="85%">
            <stop offset="0%" stopColor="var(--blue-deep)" />
            <stop offset="22%" stopColor="var(--blue-primary)" />
            <stop offset="44%" stopColor="var(--ice-blue)" />
            <stop offset="66%" stopColor="var(--blue-medium)" />
            <stop offset="85%" stopColor="var(--blue-light)" />
            <stop offset="100%" stopColor="var(--blue-deep)" />
          </linearGradient>

          <linearGradient id="welcomeBlueHighlight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--ice-blue-soft)" stopOpacity="0.92" />
            <stop offset="50%" stopColor="var(--blue-light)" stopOpacity="0.55" />
            <stop offset="100%" stopColor="var(--ice-blue-soft)" stopOpacity="0.88" />
          </linearGradient>
        </defs>

        {/* Subtle deep-blue bevel depth */}
        <g transform="translate(0, 2.4)" opacity="0.68">
          <path
            d={HELLO_PATH_D}
            pathLength="1000"
            className="welcome-stroke"
            fill="none"
            stroke="var(--blue-deep)"
            strokeWidth="12.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Main metallic portfolio-blue stroke (triggers animationend at 3000ms) */}
        <path
          d={HELLO_PATH_D}
          pathLength="1000"
          className="welcome-stroke"
          fill="none"
          stroke="url(#welcomeBlueMain)"
          strokeWidth="10.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          onAnimationEnd={handleAnimationEnd}
        />

        {/* Soft ice-blue specular metallic highlight */}
        <g transform="translate(-0.7, -1.2)" opacity="0.74">
          <path
            d={HELLO_PATH_D}
            pathLength="1000"
            className="welcome-stroke"
            fill="none"
            stroke="url(#welcomeBlueHighlight)"
            strokeWidth="3.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
}
