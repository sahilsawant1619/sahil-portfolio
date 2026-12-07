import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { PRELOADER_CONTENT } from '../data/heroContent';

interface IntroPreloaderProps {
  onRevealStart?: () => void;
  onComplete: () => void;
  durationMs?: number;
}

type LoaderPhase = 'counting' | 'holding' | 'exiting';

export const IntroPreloader: React.FC<IntroPreloaderProps> = ({
  onRevealStart,
  onComplete,
  durationMs = 1900,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<LoaderPhase>('counting');

  const onRevealStartRef = useRef(onRevealStart);
  const onCompleteRef = useRef(onComplete);
  onRevealStartRef.current = onRevealStart;
  onCompleteRef.current = onComplete;

  useEffect(() => {
    let rafId = 0;
    let holdTimer: number | null = null;
    let revealTimer: number | null = null;
    let doneTimer: number | null = null;
    let cancelled = false;

    const triggerExit = () => {
      if (cancelled) return;
      setPhase('exiting');

      if (prefersReducedMotion) {
        onRevealStartRef.current?.();
        doneTimer = window.setTimeout(() => {
          if (!cancelled) onCompleteRef.current();
        }, 320);
        return;
      }

      // Curtain begins lifting right as the top pills fan out horizontally
      revealTimer = window.setTimeout(() => {
        if (!cancelled) onRevealStartRef.current?.();
      }, 210);

      // Unmount cleanly once curtain and staggered last pill have fully exited
      doneTimer = window.setTimeout(() => {
        if (!cancelled) onCompleteRef.current();
      }, 1020);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        cancelAnimationFrame(rafId);
        if (holdTimer !== null) window.clearTimeout(holdTimer);
        setProgress(100);
        triggerExit();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    const start = performance.now();
    const effectiveDuration = prefersReducedMotion ? 550 : durationMs;

    const tick = (now: number) => {
      if (cancelled) return;
      const elapsed = now - start;
      const t = Math.min(1, elapsed / effectiveDuration);
      // Smooth non-linear curve matching 000 -> fast middle -> graceful ease into 100
      const eased = 1 - Math.pow(1 - t, 2.35);
      const nextVal = Math.min(100, Math.round(eased * 100));
      setProgress(nextVal);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        setPhase('holding');
        holdTimer = window.setTimeout(
          triggerExit,
          prefersReducedMotion ? 160 : 420
        );
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      window.removeEventListener('keydown', handleKeyDown);
      cancelAnimationFrame(rafId);
      if (holdTimer !== null) window.clearTimeout(holdTimer);
      if (revealTimer !== null) window.clearTimeout(revealTimer);
      if (doneTimer !== null) window.clearTimeout(doneTimer);
    };
  }, [durationMs, prefersReducedMotion]);

  const formattedCounter = String(progress).padStart(3, '0');
  const isExiting = phase === 'exiting';

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading portfolio, ${progress} percent`}
      className={`fixed inset-0 z-50 overflow-hidden select-none ${
        isExiting ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
    >
      {/* Layer 1: Dark Obsidian Curtain Backdrop — slides upward from bottom to reveal Hero */}
      <motion.div
        aria-hidden="true"
        initial={{ y: '0%', opacity: 1 }}
        animate={
          isExiting
            ? prefersReducedMotion
              ? { opacity: 0 }
              : { y: '-100%' }
            : { y: '0%', opacity: 1 }
        }
        transition={
          prefersReducedMotion
            ? { duration: 0.3, ease: 'easeOut' }
            : {
                delay: 0.21,
                duration: 0.72,
                ease: [0.65, 0, 0.35, 1],
              }
        }
        className="absolute inset-0 bg-[#0D0C0C] will-change-transform"
        style={{
          backgroundImage: [
            'radial-gradient(ellipse 52% 38% at 50% 6%, rgba(44, 38, 37, 0.74) 0%, rgba(13, 12, 12, 0) 72%)',
            'radial-gradient(ellipse 36% 42% at 2% 72%, rgba(92, 48, 26, 0.46) 0%, rgba(13, 12, 12, 0) 72%)',
            'radial-gradient(ellipse 34% 44% at 96% 52%, rgba(64, 52, 46, 0.36) 0%, rgba(13, 12, 12, 0) 70%)',
          ].join(', '),
        }}
      >
        {/* Fine tactile obsidian matte grain */}
        <div className="hero-grain absolute inset-0 opacity-90" />
      </motion.div>

      {/* Layer 2: Foreground Chrome (Header, Center Pill Stack, Bottom Counter & Progress Line) */}
      <div className="relative z-10 h-full w-full flex flex-col justify-between px-5 sm:px-9 lg:px-12 py-5 sm:py-7 lg:py-8">
        {/* Top Metadata Bar */}
        <motion.header
          initial={{ opacity: 1 }}
          animate={{ opacity: isExiting ? 0 : 1 }}
          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-between gap-4 text-[11.5px] sm:text-[12.5px] tracking-[-0.01em]"
        >
          <div className="flex items-center gap-1.5 whitespace-nowrap shrink-0">
            <span className="font-semibold text-[#F2EEE9]">
              {PRELOADER_CONTENT.brandName}
            </span>
            <span aria-hidden="true" className="text-[#78736E]">
              ·
            </span>
            <span className="font-normal text-[#9E9993]">
              {PRELOADER_CONTENT.brandSuffix}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 text-[#D2CDC7] font-normal whitespace-nowrap shrink-0">
            {PRELOADER_CONTENT.disciplines.map((item, idx) => (
              <React.Fragment key={item}>
                {idx > 0 && (
                  <span aria-hidden="true" className="text-[#706B66]">
                    ·
                  </span>
                )}
                <span>{item}</span>
              </React.Fragment>
            ))}
          </div>
        </motion.header>

        {/* Center Beveled 3D Pill Stack (floats above curtain during alternating horizontal fan-out) */}
        <div className="flex-1 flex items-center justify-center py-4">
          <div className="w-[min(86vw,426px)] flex flex-col items-center">
            {PRELOADER_CONTENT.pills.map((pill, idx) => {
              const visible = progress >= pill.threshold || phase !== 'counting';
              const isLast = idx === PRELOADER_CONTENT.pills.length - 1;
              // Exact alternating horizontal scatter matching reference video:
              // Pill 0 -> Right, Pill 1 -> Left, Pill 2 -> Right, Pill 3 -> Left, Pill 4 -> Right
              const exitX = idx % 2 === 0 ? '115vw' : '-115vw';

              return (
                <motion.div
                  key={pill.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 24, scale: 0.96, x: 0 }
                  }
                  animate={
                    isExiting
                      ? prefersReducedMotion
                        ? { opacity: 0 }
                        : {
                            x: exitX,
                            opacity: 1,
                            y: 0,
                            scale: 1,
                          }
                      : visible
                        ? { opacity: 1, y: 0, scale: 1, x: 0 }
                        : { opacity: 0, y: 24, scale: 0.96, x: 0 }
                  }
                  transition={
                    isExiting
                      ? prefersReducedMotion
                        ? { duration: 0.25 }
                        : {
                            delay: idx * 0.068,
                            duration: 0.72,
                            ease: [0.65, 0, 0.35, 1],
                          }
                      : {
                          duration: 0.44,
                          ease: [0.22, 1, 0.36, 1],
                        }
                  }
                  style={{
                    zIndex: idx + 1,
                    background: pill.gradient,
                    color: pill.textColor,
                    boxShadow: [
                      `inset 0 1.5px 1px ${pill.topRimColor}`,
                      'inset 0 -10px 18px rgba(0, 0, 0, 0.28)',
                      '0 14px 32px rgba(0, 0, 0, 0.5)',
                      '0 4px 10px rgba(0, 0, 0, 0.32)',
                    ].join(', '),
                  }}
                  className={`relative w-full rounded-full border border-white/[0.08] overflow-hidden flex items-start will-change-transform ${
                    idx === 0 ? 'mt-0' : '-mt-[34px] sm:-mt-[42px] lg:-mt-[46px]'
                  } ${
                    isLast
                      ? 'h-[86px] sm:h-[106px] lg:h-[114px]'
                      : 'h-[82px] sm:h-[102px] lg:h-[110px]'
                  }`}
                >
                  {/* Soft vertical bevel specular sheen */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.02) 34%, rgba(0,0,0,0.02) 70%, rgba(0,0,0,0.22) 100%)',
                    }}
                  />

                  <span className="relative z-10 pl-10 sm:pl-[62px] lg:pl-[68px] pt-[21px] sm:pt-[26px] lg:pt-[28px] text-[13px] sm:text-[14.5px] font-medium tracking-[-0.01em] whitespace-nowrap">
                    {pill.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Counter (000 -> 100) + Right Horizontal Progress Line */}
        <motion.footer
          initial={{ opacity: 1 }}
          animate={{ opacity: isExiting ? 0 : 1 }}
          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-end justify-between gap-6 pb-1 sm:pb-2"
        >
          <div className="flex flex-col items-start">
            <span className="text-[9.5px] sm:text-[10.5px] font-medium tracking-[0.22em] uppercase text-[#9A958E] mb-2 sm:mb-2.5">
              {PRELOADER_CONTENT.counterKicker}
            </span>
            <span className="font-bold leading-[0.84] tracking-[-0.04em] tabular-nums text-[#E9E5E0] text-[clamp(3.6rem,7.2vw,6.4rem)]">
              {formattedCounter}
            </span>
          </div>

          {/* Warm gold-gradient progress line anchored bottom-right */}
          <div className="pb-2 sm:pb-3 w-[124px] sm:w-[184px] lg:w-[228px] shrink-0">
            <div className="w-full h-[2px] rounded-full bg-white/[0.11] overflow-hidden">
              <div
                className="h-full w-full origin-left rounded-full will-change-transform"
                style={{
                  transform: `scaleX(${progress / 100})`,
                  background:
                    'linear-gradient(90deg, rgba(226, 220, 212, 0.45) 0%, #DFBE8A 62%, #F2D29B 100%)',
                }}
              />
            </div>
          </div>
        </motion.footer>
      </div>
    </div>
  );
};
