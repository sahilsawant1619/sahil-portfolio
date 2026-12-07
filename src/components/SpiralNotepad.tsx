import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface SpiralNotepadProps {
  roles: readonly string[];
  autoFlipMs?: number;
  paused?: boolean;
}

const RING_COUNT = 12;
const RINGS = Array.from({ length: RING_COUNT }, (_, i) => i);
const FLIP_DURATION_S = 0.56;

interface FlipState {
  currentIndex: number;
  exitingIndex: number | null;
  flipKey: number;
}

function formatCounter(index: number, total: number): string {
  return `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
}

export const SpiralNotepad: React.FC<SpiralNotepadProps> = ({
  roles,
  autoFlipMs = 3200,
  paused = false,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [state, setState] = useState<FlipState>({
    currentIndex: 0,
    exitingIndex: null,
    flipKey: 0,
  });

  const isFlippingRef = useRef(false);
  const timerRef = useRef<number | null>(null);
  const clearExitRef = useRef<number | null>(null);

  const scheduleNext = useCallback(
    (triggerFn: () => void) => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(triggerFn, autoFlipMs);
    },
    [autoFlipMs]
  );

  const flipNext = useCallback(() => {
    if (isFlippingRef.current && !prefersReducedMotion) return;

    setState((prev) => {
      const nextIdx = (prev.currentIndex + 1) % roles.length;
      if (prefersReducedMotion) {
        return {
          currentIndex: nextIdx,
          exitingIndex: null,
          flipKey: prev.flipKey + 1,
        };
      }
      isFlippingRef.current = true;
      return {
        currentIndex: nextIdx,
        exitingIndex: prev.currentIndex,
        flipKey: prev.flipKey + 1,
      };
    });

    if (!prefersReducedMotion) {
      if (clearExitRef.current !== null) window.clearTimeout(clearExitRef.current);
      clearExitRef.current = window.setTimeout(() => {
        isFlippingRef.current = false;
        setState((prev) => ({ ...prev, exitingIndex: null }));
        clearExitRef.current = null;
      }, Math.round(FLIP_DURATION_S * 1000) + 40);
    }
  }, [prefersReducedMotion, roles.length]);

  useEffect(() => {
    if (paused) {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      return;
    }
    scheduleNext(flipNext);
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, [paused, state.flipKey, flipNext, scheduleNext]);

  useEffect(() => {
    return () => {
      if (clearExitRef.current !== null) window.clearTimeout(clearExitRef.current);
    };
  }, []);

  const handleManualFlip = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    flipNext();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleManualFlip();
    }
  };

  const currentRole = roles[state.currentIndex];
  const exitingRole = state.exitingIndex !== null ? roles[state.exitingIndex] : null;

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={handleManualFlip}
      onKeyDown={handleKeyDown}
      aria-label={`Current role: ${currentRole}. Click to flip to next role.`}
      title="Click to flip page"
      className="relative w-full max-w-[340px] sm:max-w-[500px] md:max-w-[540px] lg:max-w-[555px] xl:max-w-[615px] cursor-pointer select-none pt-5 pb-4 focus-visible:outline-none group"
    >
      {/* Subtle counter-clockwise tilt matching the reference screenshot */}
      <div className="relative -rotate-[1.45deg] transition-transform duration-300 ease-out group-hover:-rotate-[0.95deg] group-focus-visible:ring-2 group-focus-visible:ring-[#171515] dark:group-focus-visible:ring-[#ECE7E3] rounded-[16px]">
        {/* Thick solid black hardboard back cover */}
        <div
          aria-hidden="true"
          className="notepad-ambient-shadow absolute inset-0 translate-x-[6px] translate-y-[10px] sm:translate-x-[7px] sm:translate-y-[12px] rounded-[13px] sm:rounded-[16px] bg-[#090909]"
        />

        {/* Stepped cream paper stack edges (4 subtle visible sheets beneath active page) */}
        <div
          aria-hidden="true"
          className="absolute inset-x-[1px] bottom-0 h-full translate-y-[7.5px] rounded-[12px] sm:rounded-[15px] bg-[#D7D2C9] border border-black/14"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-[0.5px] bottom-0 h-full translate-y-[5px] rounded-[12px] sm:rounded-[15px] bg-[#E3DFD7] border border-black/11"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bottom-0 h-full translate-y-[2.5px] rounded-[12px] sm:rounded-[15px] bg-[#EEEBE5] border border-black/9"
        />

        {/* 3D Perspective Stage */}
        <div className="notepad-stage relative h-[94px] sm:h-[126px] lg:h-[138px] xl:h-[150px] w-full">
          {/* Base active sheet (revealed immediately underneath the lifting page) */}
          <div
            className="relative z-10 h-full w-full rounded-[12px] sm:rounded-[15px] border border-black/10 overflow-hidden flex items-center"
            style={{
              background:
                'linear-gradient(180deg, #FBF9F6 0%, #F7F5F1 68%, #F1EEE8 100%)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.9)',
            }}
          >
            {/* Punched binding holes along top margin */}
            <div
              aria-hidden="true"
              className="absolute top-[7px] sm:top-[9px] inset-x-4 sm:inset-x-6 lg:inset-x-7 flex items-center justify-between pointer-events-none"
            >
              {RINGS.map((ring) => (
                <span
                  key={ring}
                  className="block w-[7px] h-[7px] sm:w-[9px] sm:h-[9px] rounded-full bg-[#242220] shadow-[inset_0_1.5px_2px_rgba(0,0,0,0.85),0_1px_0_rgba(255,255,255,0.85)]"
                />
              ))}
            </div>

            {/* Soft dynamic cast shadow from lifting page above */}
            {exitingRole && !prefersReducedMotion && (
              <div
                key={`shadow-${state.flipKey}`}
                aria-hidden="true"
                className="notepad-under-shadow pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(16,14,12,0.28) 0%, rgba(16,14,12,0.08) 55%, rgba(16,14,12,0) 100%)',
                }}
              />
            )}

            {/* Subtle top-margin inner shading */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-black/[0.03] to-transparent"
            />

            {/* Role typography — single crisp bold line */}
            <motion.div
              key={prefersReducedMotion ? `rm-${state.currentIndex}` : 'static-base'}
              initial={prefersReducedMotion ? { opacity: 0 } : false}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="w-full px-5 sm:px-7 lg:px-8 pt-3 sm:pt-3.5 pb-1 flex items-center"
            >
              <span
                className={`font-bold tracking-[-0.035em] leading-[1.06] text-[#111010] whitespace-nowrap ${
                  currentRole.length > 24
                    ? 'text-[clamp(1.02rem,2.7vw,1.95rem)] lg:text-[clamp(1.42rem,2.05vw,2.1rem)]'
                    : 'text-[clamp(1.22rem,3.4vw,2.55rem)] lg:text-[clamp(1.85rem,2.55vw,2.68rem)]'
                }`}
              >
                {currentRole}
              </span>
            </motion.div>

            {/* Bottom-right page counter */}
            <span className="absolute right-3.5 sm:right-5 bottom-2 sm:bottom-2.5 font-mono text-[9.5px] sm:text-[11px] font-medium tracking-[0.04em] tabular-nums text-[#8E8983]">
              {formatCounter(state.currentIndex, roles.length)}
            </span>
          </div>

          {/* 3D Double-Sided Full Flip Exiting Sheet (arcs fast over 180° and tucks cleanly behind at full opacity) */}
          {exitingRole !== null && state.exitingIndex !== null && !prefersReducedMotion && (
            <div
              key={`flip-${state.flipKey}`}
              aria-hidden="true"
              className="notepad-leaf-flip pointer-events-none absolute inset-0"
            >
              {/* Front Face (visible 0° -> 90°) */}
              <div
                className="notepad-face-front absolute inset-0 rounded-[12px] sm:rounded-[15px] border border-black/11 overflow-hidden flex items-center"
                style={{
                  background:
                    'linear-gradient(180deg, #FBF9F6 0%, #F7F5F1 68%, #F0EDE7 100%)',
                }}
              >
                <div className="absolute top-[7px] sm:top-[9px] inset-x-4 sm:inset-x-6 lg:inset-x-7 flex items-center justify-between">
                  {RINGS.map((ring) => (
                    <span
                      key={ring}
                      className="block w-[7px] h-[7px] sm:w-[9px] sm:h-[9px] rounded-full bg-[#242220]"
                    />
                  ))}
                </div>
                <div className="w-full px-5 sm:px-7 lg:px-8 pt-3 sm:pt-3.5 pb-1 flex items-center">
                  <span
                    className={`font-bold tracking-[-0.035em] leading-[1.06] text-[#111010] whitespace-nowrap ${
                      exitingRole.length > 24
                        ? 'text-[clamp(1.02rem,2.7vw,1.95rem)] lg:text-[clamp(1.42rem,2.05vw,2.1rem)]'
                        : 'text-[clamp(1.22rem,3.4vw,2.55rem)] lg:text-[clamp(1.85rem,2.55vw,2.68rem)]'
                    }`}
                  >
                    {exitingRole}
                  </span>
                </div>
                <span className="absolute right-3.5 sm:right-5 bottom-2 sm:bottom-2.5 font-mono text-[9.5px] sm:text-[11px] font-medium tracking-[0.04em] tabular-nums text-[#8E8983]">
                  {formatCounter(state.exitingIndex, roles.length)}
                </span>
                {/* Subtle shading as front page lifts past overhead light */}
                <div className="notepad-leaf-shade absolute inset-0 bg-[#1B1815]" />
              </div>

              {/* Clean Blank Paper Back Face (visible 90° -> 180° as page flips smoothly behind) */}
              <div
                className="notepad-face-back absolute inset-0 rounded-[12px] sm:rounded-[15px] border border-black/10 overflow-hidden"
                style={{
                  background:
                    'linear-gradient(0deg, #ECE8E0 0%, #E3DFD6 56%, #D8D3C9 100%)',
                  boxShadow: 'inset 0 -8px 18px rgba(0,0,0,0.06)',
                }}
              >
                <div className="absolute top-[7px] sm:top-[9px] inset-x-4 sm:inset-x-6 lg:inset-x-7 flex items-center justify-between opacity-75">
                  {RINGS.map((ring) => (
                    <span
                      key={ring}
                      className="block w-[7px] h-[7px] sm:w-[9px] sm:h-[9px] rounded-full bg-[#2B2927]"
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 12 Brushed-Steel Spiral Binding Wire Loops (rendered cleanly above hinge seam) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-[14px] sm:-top-[17px] inset-x-4 sm:inset-x-6 lg:inset-x-7 z-30 flex items-center justify-between"
          >
            {RINGS.map((ring) => (
              <svg
                key={ring}
                viewBox="0 0 12 32"
                className="w-[8px] h-[24px] sm:w-[10px] sm:h-[30px] overflow-visible drop-shadow-[0_1.5px_1.5px_rgba(0,0,0,0.28)]"
                fill="none"
              >
                <defs>
                  <linearGradient id={`wire-metal-${ring}`} x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#62605C" />
                    <stop offset="28%" stopColor="#F5F4F1" />
                    <stop offset="56%" stopColor="#B6B3AD" />
                    <stop offset="85%" stopColor="#4F4D4A" />
                    <stop offset="100%" stopColor="#85827C" />
                  </linearGradient>
                  <linearGradient id={`wire-arch-${ring}`} x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="35%" stopColor="#D6D3CD" />
                    <stop offset="75%" stopColor="#6D6A65" />
                    <stop offset="100%" stopColor="#262422" />
                  </linearGradient>
                </defs>
                {/* Stadium wire loop arching above the top edge into the punched hole */}
                <rect
                  x="1.6"
                  y="1.6"
                  width="8.8"
                  height="26.2"
                  rx="4.4"
                  stroke={`url(#wire-metal-${ring})`}
                  strokeWidth="2.35"
                />
                {/* Crisp specular top highlight on metallic wire */}
                <path
                  d="M 2.3 15 L 2.3 6.2 A 3.7 3.7 0 0 1 9.5 5.2"
                  stroke={`url(#wire-arch-${ring})`}
                  strokeWidth="0.95"
                  strokeLinecap="round"
                  opacity="0.9"
                />
              </svg>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
