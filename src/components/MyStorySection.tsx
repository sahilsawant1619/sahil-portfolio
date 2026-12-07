import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { Award, History } from 'lucide-react';
import { TIMELINE_MILESTONES } from '../data/timelineData';
import { CertificateId } from '../data/certificatesData';

interface MyStorySectionProps {
  isDark: boolean;
  onOpenCertificate: (certificateId: CertificateId) => void;
}

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

interface OdometerDigitProps {
  digit: string;
  staggerIndex: number;
  reducedMotion: boolean;
}

const OdometerDigit: React.FC<OdometerDigitProps> = ({
  digit,
  staggerIndex,
  reducedMotion,
}) => {
  const numericDigit = Number(digit);
  const safeDigit = Number.isNaN(numericDigit) ? 0 : Math.max(0, Math.min(9, numericDigit));

  return (
    <span
      className="relative inline-block h-[1em] overflow-hidden align-top leading-none"
      aria-hidden="true"
    >
      <span
        style={{
          transform: `translate3d(0, -${safeDigit * 10}%, 0)`,
          transition: reducedMotion
            ? 'transform 120ms ease-out'
            : 'transform 560ms cubic-bezier(0.22, 1, 0.36, 1)',
          transitionDelay: reducedMotion ? '0ms' : `${staggerIndex * 45}ms`,
        }}
        className="flex flex-col h-[10em] will-change-transform"
      >
        {DIGITS.map((d) => (
          <span
            key={d}
            className="flex h-[1em] shrink-0 items-center justify-center leading-none"
          >
            {d}
          </span>
        ))}
      </span>
    </span>
  );
};

export const MyStorySection: React.FC<MyStorySectionProps> = ({
  isDark,
  onOpenCertificate,
}) => {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeIdx, setActiveIdx] = useState<number>(0);

  const spineContainerRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);

  // Continuous scroll-linked vertical spine fill matching video behavior
  const { scrollYProgress } = useScroll({
    target: spineContainerRef,
    offset: ['start 48%', 'end 52%'],
  });
  const smoothSpineProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    mass: 0.5,
  });

  // Viewport-center scroll spy that cleanly activates milestone 0..4
  useEffect(() => {
    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const isCompact = window.innerWidth < 1024;
      const anchorY = window.innerHeight * (isCompact ? 0.56 : 0.44);
      let bestIdx = 0;
      let bestDist = Infinity;

      itemRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const pivotY = rect.top + Math.min(rect.height * 0.25, 52);
        const dist = Math.abs(pivotY - anchorY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });

      setActiveIdx((prev) => (prev === bestIdx ? prev : bestIdx));
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const active = TIMELINE_MILESTONES[activeIdx] ?? TIMELINE_MILESTONES[0];
  const yearDigits = active.year.split('');
  const indexDigits = active.indexLabel.split('');
  const totalCount = TIMELINE_MILESTONES.length;
  const progressRatio = totalCount > 1 ? activeIdx / (totalCount - 1) : 0;

  const scrollToMilestone = (idx: number) => {
    setActiveIdx(idx);
    itemRefs.current[idx]?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'center',
    });
  };

  return (
    <section
      id="story"
      aria-label="My story timeline"
      className="relative w-full bg-[#FAF8F5] dark:bg-[#171616] text-[#171515] dark:text-[#F2EEEA] transition-colors duration-500"
    >
      {/* Section-scoped sticky full-viewport ambient corner glows (GPU opacity crossfade — zero CPU gradient repaint lag) */}
      <div
        aria-hidden="true"
        className="pointer-events-none sticky top-0 z-0 h-[100dvh] -mb-[100dvh] w-full overflow-hidden"
      >
        {TIMELINE_MILESTONES.map((milestone, idx) => {
          const isCurrent = idx === activeIdx;
          return (
            <div
              key={milestone.id}
              className="absolute inset-0 transition-opacity duration-700 ease-out"
              style={{
                opacity: isCurrent ? 1 : 0,
                backgroundImage: [
                  `radial-gradient(ellipse 46% 52% at 0% 6%, ${
                    isDark ? milestone.topLeftGlowDark : milestone.topLeftGlowLight
                  } 0%, transparent 72%)`,
                  `radial-gradient(ellipse 46% 52% at 100% 96%, ${
                    isDark ? milestone.bottomRightGlowDark : milestone.bottomRightGlowLight
                  } 0%, transparent 72%)`,
                ].join(', '),
              }}
            />
          );
        })}

        {/* Ultra-delicate diagonal top-left -> bottom-right architectural pinstripes */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: isDark
              ? 'repeating-linear-gradient(45deg, transparent 0px, transparent 20px, rgba(255,255,255,0.022) 20px, rgba(255,255,255,0.022) 21px)'
              : 'repeating-linear-gradient(45deg, transparent 0px, transparent 20px, rgba(23,21,21,0.022) 20px, rgba(23,21,21,0.022) 21px)',
          }}
        />
      </div>

      {/* Main 2-Column Editorial Content */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[7.2vw]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start">
          {/* LEFT COLUMN: Sticky Odometer Year & Progress Indicator (sticky top header on mobile matching reference) */}
          <div className="lg:col-span-6 sticky top-[62px] sm:top-[68px] lg:top-[28dvh] z-20 -mx-6 px-6 sm:-mx-10 sm:px-10 lg:mx-0 lg:px-0 pt-5 pb-4 sm:pt-6 sm:pb-5 lg:py-0 lg:pr-12 xl:pr-16 bg-[#FAF8F5]/94 dark:bg-[#171616]/94 lg:bg-transparent dark:lg:bg-transparent backdrop-blur-md lg:backdrop-blur-none border-b border-black/[0.06] dark:border-white/[0.08] lg:border-b-0">
            <div className="max-w-[540px]">
              {/* Eyebrow */}
              <div className="hidden sm:inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="w-[5px] h-[5px] rounded-full bg-[#92887F] dark:bg-[#8E8780]"
                />
                <span className="text-[13px] font-medium tracking-[-0.01em] text-[#66615C] dark:text-[#A49E98]">
                  My story
                </span>
              </div>

              {/* Bold Editorial Heading */}
              <h2 className="sm:mt-2.5 text-[clamp(1.65rem,6.4vw,3.15rem)] font-bold tracking-[-0.038em] leading-[1.06] text-[#171515] dark:text-[#F2EEEA]">
                Let&apos;s go back in time.
              </h2>

              {/* Giant 4-Digit Slot-Machine Odometer Year */}
              <div
                aria-label={`Year ${active.year}`}
                className="mt-2 sm:mt-4 flex items-center font-extrabold tracking-[-0.045em] text-[clamp(3.7rem,16vw,4.9rem)] sm:text-[clamp(4.6rem,13vw,6.2rem)] lg:text-[clamp(5.6rem,11.8vw,11.4rem)] leading-none tabular-nums text-[#171515] dark:text-[#F2EEEA] select-none"
              >
                <span className="sr-only">{active.year}</span>
                {yearDigits.map((digit, pos) => (
                  <OdometerDigit
                    key={pos}
                    digit={digit}
                    staggerIndex={yearDigits.length - 1 - pos}
                    reducedMotion={prefersReducedMotion}
                  />
                ))}
              </div>

              {/* Active Milestone Monospace Date Range */}
              <div className="mt-2.5 sm:mt-4 h-[18px] sm:h-[20px] overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="font-mono text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-[#5B5651] dark:text-[#A59F99]"
                  >
                    {active.dateRange}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Counter + Scrubbable Progress Line (01 / 05 ——————) */}
              <div className="mt-2.5 sm:mt-4 flex items-center gap-3.5">
                <div className="inline-flex items-center gap-2 font-mono text-[11.5px] tracking-[0.06em] tabular-nums text-[#171515] dark:text-[#F2EEEA]">
                  <History
                    className="w-[14px] h-[14px] text-[#66615C] dark:text-[#9A948E]"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <span className="inline-flex items-center font-semibold">
                    <span className="sr-only">{active.indexLabel}</span>
                    {indexDigits.map((digit, pos) => (
                      <OdometerDigit
                        key={pos}
                        digit={digit}
                        staggerIndex={indexDigits.length - 1 - pos}
                        reducedMotion={prefersReducedMotion}
                      />
                    ))}
                  </span>
                  <span className="text-[#8A847E] dark:text-[#7D7872]">
                    / {String(totalCount).padStart(2, '0')}
                  </span>
                </div>

                {/* Progress Track with Sliding Active Indicator & Milestone Quick-Jump Dots */}
                <div className="relative w-[136px] sm:w-[168px] h-[16px] flex items-center">
                  <div className="relative w-full h-[1.5px] rounded-full bg-black/[0.14] dark:bg-white/[0.15] overflow-hidden">
                    <motion.div
                      animate={{ width: `${Math.max(4, progressRatio * 100)}%` }}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.1 }
                          : { type: 'spring', stiffness: 260, damping: 28 }
                      }
                      className="h-full bg-[#171515] dark:bg-[#F2EEEA]"
                    />
                  </div>

                  {/* Subtle dark sliding marker knob matching screenshot */}
                  <motion.span
                    aria-hidden="true"
                    animate={{
                      left: `calc(${progressRatio * 100}% - ${progressRatio * 5}px)`,
                    }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.1 }
                        : { type: 'spring', stiffness: 260, damping: 28 }
                    }
                    className="pointer-events-none absolute top-1/2 -translate-y-1/2 w-[5px] h-[3px] rounded-full bg-[#171515] dark:bg-[#F2EEEA]"
                  />

                  {/* Accessible invisible jump buttons along the track */}
                  <div className="absolute inset-0 flex items-center justify-between">
                    {TIMELINE_MILESTONES.map((m, idx) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => scrollToMilestone(idx)}
                        aria-label={`Jump to milestone ${m.indexLabel}: ${m.role}`}
                        className="w-5 h-5 -mx-1 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#171515] dark:focus-visible:ring-[#F2EEEA] rounded-full"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Vertical Timeline Spine & 5 Scroll-Spy Milestones */}
          <div className="lg:col-span-6 pt-8 pb-28 sm:pt-12 sm:pb-28 lg:pt-[42dvh] lg:pb-[36dvh]">
            <div
              ref={spineContainerRef}
              className="relative pl-7 sm:pl-10 lg:pl-11"
            >
              {/* Static Background Vertical Spine */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-2 bottom-2 w-[1.25px] bg-black/[0.13] dark:bg-white/[0.14]"
              />

              {/* Scroll-Linked Dark Ink Spine Fill */}
              <motion.div
                aria-hidden="true"
                style={{
                  scaleY: prefersReducedMotion ? progressRatio : smoothSpineProgress,
                  transformOrigin: 'top center',
                }}
                className="pointer-events-none absolute left-0 top-2 bottom-2 w-[1.5px] bg-[#171515] dark:bg-[#F2EEEA] will-change-transform"
              />

              {/* 5 Milestone Entries */}
              <div className="flex flex-col gap-14 sm:gap-24 lg:gap-32">
                {TIMELINE_MILESTONES.map((item, idx) => {
                  const isActive = idx === activeIdx;
                  const isPassed = idx < activeIdx;
                  const showEmeraldNode = item.accentDot === 'emerald';

                  return (
                    <article
                      key={item.id}
                      ref={(el) => {
                        itemRefs.current[idx] = el;
                      }}
                      onClick={() => scrollToMilestone(idx)}
                      className={`group relative cursor-pointer transition-opacity duration-400 ${
                        isActive
                          ? 'opacity-100'
                          : 'opacity-[0.34] hover:opacity-70'
                      }`}
                    >
                      {/* Timeline Node Anchored Directly on the Spine */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -left-[28px] sm:-left-[40px] lg:-left-[44px] top-[18px] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
                      >
                        {showEmeraldNode ? (
                          <div className="relative flex items-center justify-center">
                            {/* Crisp vertical top tick matching reference screenshot */}
                            <span
                              className={`absolute -top-[14px] w-[1.5px] h-[12px] transition-opacity duration-300 ${
                                isActive
                                  ? 'bg-[#171515] dark:bg-[#F2EEEA] opacity-100'
                                  : 'opacity-0'
                              }`}
                            />
                            {/* Soft translucent green halo */}
                            <span
                              className={`flex items-center justify-center rounded-full transition-all duration-300 ${
                                isActive
                                  ? 'w-[28px] h-[28px] bg-[#7FAF69]/24'
                                  : 'w-[18px] h-[18px] bg-[#7FAF69]/14'
                              }`}
                            >
                              <span className="w-[11px] h-[11px] rounded-full bg-[#7FAF69]" />
                            </span>
                          </div>
                        ) : (
                          <span
                            className={`flex items-center justify-center rounded-full transition-all duration-300 ${
                              isActive
                                ? 'w-[20px] h-[20px] bg-[#171515]/10 dark:bg-[#F2EEEA]/15'
                                : 'w-[12px] h-[12px] bg-transparent'
                            }`}
                          >
                            <span
                              className={`rounded-full transition-all duration-300 ${
                                isActive
                                  ? 'w-[9px] h-[9px] bg-[#171515] dark:bg-[#F2EEEA]'
                                  : isPassed
                                    ? 'w-[6.5px] h-[6.5px] bg-[#171515]/55 dark:bg-[#F2EEEA]/55'
                                    : 'w-[6.5px] h-[6.5px] bg-black/[0.24] dark:bg-white/[0.28]'
                              }`}
                            />
                          </span>
                        )}
                      </div>

                      {/* Monospace Date Range */}
                      <div className="font-mono text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-[#66615C] dark:text-[#9D9791]">
                        {item.dateRange}
                      </div>

                      {/* Role / Degree Heading */}
                      <h3 className="mt-2 text-[clamp(1.6rem,2.45vw,2.15rem)] font-bold tracking-[-0.032em] leading-[1.12] text-[#171515] dark:text-[#F2EEEA]">
                        {item.role}
                      </h3>

                      {/* Company / Organization */}
                      <p className="mt-1.5 text-[15px] sm:text-[16px] font-medium text-[#524E4A] dark:text-[#B5B0AA]">
                        {item.organization}
                      </p>

                      {/* Bullet Highlights with Editorial En-Dashes */}
                      <ul className="mt-5 space-y-2.5 max-w-[48ch]">
                        {item.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2.5 text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#4A4642] dark:text-[#C5C0BA]"
                          >
                            <span
                              aria-hidden="true"
                              className="shrink-0 text-[#8A847E] dark:text-[#7D7872] select-none"
                            >
                              –
                            </span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>

                      {item.certificateId && (
                        <div className="mt-5">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenCertificate(item.certificateId!);
                            }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-black/[0.14] dark:border-white/[0.16] bg-white/65 dark:bg-white/[0.05] hover:bg-[#171515] hover:text-[#F5F2EE] hover:border-[#171515] dark:hover:bg-[#F2EEEA] dark:hover:text-[#151314] dark:hover:border-[#F2EEEA] text-[12.5px] font-medium tracking-[-0.01em] text-[#171515] dark:text-[#ECE7E3] transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171515] dark:focus-visible:ring-[#ECE7E3]"
                          >
                            <Award className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />
                            <span>See certificate</span>
                          </button>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
