import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check } from 'lucide-react';
import { DOORS_DATA, DoorConfig, DoorId, getDoorById } from '../data/doorsData';
import { CertificateId } from '../data/certificatesData';
import { DoorShowcaseDrawer } from './DoorShowcaseDrawer';

interface DoorsSectionProps {
  isDark: boolean;
  clock: { time: string; date: string };
  requestedDoorId: DoorId | null;
  onRequestedDoorHandled: () => void;
  onNavigateHome: () => void;
  onNavigateToStory?: () => void;
  onNavigateToContact?: () => void;
  onOpenCertificate?: (certificateId: CertificateId) => void;
  onNotice?: (message: string) => void;
  onShowcaseOpenChange?: (isOpen: boolean) => void;
}

type PortalPhase =
  | 'idle'
  | 'opening'
  | 'zooming-in'
  | 'open'
  | 'exiting-drawer'
  | 'zooming-out'
  | 'closing';

export const DoorsSection: React.FC<DoorsSectionProps> = ({
  isDark,
  clock,
  requestedDoorId,
  onRequestedDoorHandled,
  onNavigateHome,
  onNavigateToStory,
  onNavigateToContact,
  onOpenCertificate,
  onNotice,
  onShowcaseOpenChange,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const wallRef = useRef<HTMLDivElement | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const doorRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const timersRef = useRef<number[]>([]);
  const rafRef = useRef<number | null>(null);
  const carouselScrollRafRef = useRef<number | null>(null);
  const lockedOriginRef = useRef<{ x: string; y: string }>({ x: '50%', y: '56%' });

  const [hoveredId, setHoveredId] = useState<DoorId | null>(null);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number }>({
    x: 110,
    y: 180,
  });
  const [mobileSelectedId, setMobileSelectedId] = useState<DoorId>('door-fullstack');

  const [activeDoorId, setActiveDoorId] = useState<DoorId | null>(null);
  const [phase, setPhase] = useState<PortalPhase>('idle');
  const [zoomOrigin, setZoomOrigin] = useState<{ x: string; y: string }>({
    x: '50%',
    y: '56%',
  });

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearTimers();
      if (carouselScrollRafRef.current !== null) {
        window.cancelAnimationFrame(carouselScrollRafRef.current);
      }
    };
  }, [clearTimers]);

  // Live-sync active mobile door title, subtitle & pagination pill as user swipes horizontally
  const handleCarouselScroll = useCallback(() => {
    if (window.innerWidth >= 768) return;
    if (carouselScrollRafRef.current !== null) return;
    carouselScrollRafRef.current = window.requestAnimationFrame(() => {
      carouselScrollRafRef.current = null;
      const scroller = carouselRef.current;
      if (!scroller) return;
      const scrollerRect = scroller.getBoundingClientRect();
      const centerX = scrollerRect.left + scrollerRect.width * 0.5;
      let closestId: DoorId = DOORS_DATA[0].id;
      let minDist = Infinity;

      for (const d of DOORS_DATA) {
        const el = doorRefs.current[d.id];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const dist = Math.abs(rect.left + rect.width * 0.5 - centerX);
        if (dist < minDist) {
          minDist = dist;
          closestId = d.id;
        }
      }
      setMobileSelectedId((prev) => (prev === closestId ? prev : closestId));
    });
  }, []);

  const scrollToMobileDoor = useCallback((doorId: DoorId) => {
    setMobileSelectedId(doorId);
    const scroller = carouselRef.current;
    const doorEl = doorRefs.current[doorId];
    if (!scroller || !doorEl) return;
    const scrollerRect = scroller.getBoundingClientRect();
    const doorRect = doorEl.getBoundingClientRect();
    const targetLeft =
      scroller.scrollLeft +
      (doorRect.left - scrollerRect.left) -
      (scrollerRect.width - doorRect.width) * 0.5;
    scroller.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
  }, []);

  // Clear door hover state cleanly if user scrolls away while hovering a door
  useEffect(() => {
    if (!hoveredId) return;
    const clearHover = () => setHoveredId(null);
    window.addEventListener('scroll', clearHover, { passive: true });
    return () => window.removeEventListener('scroll', clearHover);
  }, [hoveredId]);

  useEffect(() => {
    const isPortalEngaged =
      phase === 'zooming-in' ||
      phase === 'open' ||
      phase === 'exiting-drawer' ||
      phase === 'zooming-out';
    onShowcaseOpenChange?.(isPortalEngaged);
    if (!isPortalEngaged) return;
    const prevHtmlOverflowY = document.documentElement.style.overflowY;
    const prevBodyOverflowY = document.body.style.overflowY;
    document.documentElement.style.overflowY = 'hidden';
    document.body.style.overflowY = 'hidden';
    return () => {
      document.documentElement.style.overflowY = prevHtmlOverflowY;
      document.body.style.overflowY = prevBodyOverflowY;
    };
  }, [phase, onShowcaseOpenChange]);

  const computeDoorOrigin = useCallback((doorId: DoorId) => {
    const wallEl = wallRef.current;
    const doorEl = doorRefs.current[doorId];
    if (!wallEl || !doorEl) {
      return { x: '50%', y: '62%' };
    }
    const wallRect = wallEl.getBoundingClientRect();
    const doorRect = doorEl.getBoundingClientRect();
    // Aim squarely inside the luminous open doorway interior so full-screen zoom fills edge-to-edge cleanly
    const cx = ((doorRect.left + doorRect.width * 0.56 - wallRect.left) / wallRect.width) * 100;
    const cy = ((doorRect.top + doorRect.height * 0.52 - wallRect.top) / wallRect.height) * 100;
    return {
      x: `${Math.max(8, Math.min(92, cx)).toFixed(2)}%`,
      y: `${Math.max(20, Math.min(82, cy)).toFixed(2)}%`,
    };
  }, []);

  const startDoorEntrySequence = useCallback(
    (doorId: DoorId) => {
      clearTimers();
      setHoveredId(null);
      setActiveDoorId(doorId);
      setMobileSelectedId(doorId);

      if (prefersReducedMotion) {
        setPhase('open');
        return;
      }

      if (window.innerWidth < 768) {
        scrollToMobileDoor(doorId);
      }

      const origin = computeDoorOrigin(doorId);
      lockedOriginRef.current = origin;
      setZoomOrigin(origin);
      setPhase('opening');

      // Stage 1 -> Stage 2: Let the door leaf swing smoothly inward first, then glide full-screen through the portal
      const tZoomIn = window.setTimeout(() => {
        const refreshed = computeDoorOrigin(doorId);
        lockedOriginRef.current = refreshed;
        setZoomOrigin(refreshed);
        setPhase('zooming-in');
      }, 520);

      // Stage 2 -> Stage 3: Full-screen veil reaches 100% coverage right as doorway fills viewport -> reveal showcase
      const tOpen = window.setTimeout(() => {
        setPhase('open');
      }, 1420);

      timersRef.current.push(tZoomIn, tOpen);
    },
    [clearTimers, prefersReducedMotion, computeDoorOrigin, scrollToMobileDoor]
  );

  const enterDoor = useCallback(
    (doorId: DoorId) => {
      if (phase !== 'idle') return;
      const sectionEl = document.getElementById('doors');
      if (sectionEl && Math.abs(sectionEl.getBoundingClientRect().top) > 14) {
        sectionEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const startTime = performance.now();
        let lastY = window.scrollY;
        let settled = 0;

        const waitUntilAligned = () => {
          const top = sectionEl.getBoundingClientRect().top;
          const elapsed = performance.now() - startTime;
          if (Math.abs(window.scrollY - lastY) < 0.8) settled += 1;
          else settled = 0;
          lastY = window.scrollY;

          if (Math.abs(top) < 8 || (elapsed > 140 && settled >= 3) || elapsed >= 680) {
            rafRef.current = null;
            startDoorEntrySequence(doorId);
            return;
          }
          rafRef.current = window.requestAnimationFrame(waitUntilAligned);
        };
        rafRef.current = window.requestAnimationFrame(waitUntilAligned);
        return;
      }

      startDoorEntrySequence(doorId);
    },
    [phase, startDoorEntrySequence]
  );

  const exitDoorSmoothly = useCallback(
    (afterExit?: { type: 'home' | 'story' | 'contact' } | { type: 'door'; nextDoorId: DoorId }) => {
      if (phase !== 'open' || !activeDoorId) return;
      clearTimers();
      setHoveredId(null);

      const finishAction = () => {
        if (!afterExit) return;
        if (afterExit.type === 'home') onNavigateHome();
        else if (afterExit.type === 'story') onNavigateToStory?.();
        else if (afterExit.type === 'contact') onNavigateToContact?.();
      };

      if (prefersReducedMotion) {
        if (afterExit?.type === 'door') {
          setActiveDoorId(afterExit.nextDoorId);
          setMobileSelectedId(afterExit.nextDoorId);
          return;
        }
        setPhase('idle');
        setActiveDoorId(null);
        if (afterExit) window.requestAnimationFrame(finishAction);
        return;
      }

      // Align #doors behind the opaque full-screen veil before smoothly gliding backward out of the doorway
      const prevHtml = document.documentElement.style.overflowY;
      const prevBody = document.body.style.overflowY;
      document.documentElement.style.overflowY = '';
      document.body.style.overflowY = '';
      const doorsEl = document.getElementById('doors');
      if (doorsEl && Math.abs(doorsEl.getBoundingClientRect().top) > 10) {
        doorsEl.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' });
      }
      document.documentElement.style.overflowY = prevHtml;
      document.body.style.overflowY = prevBody;

      // Keep exact doorway origin locked so backward pull-out traces the identical path out of the arch
      setZoomOrigin(lockedOriginRef.current);

      // Step 1: Softly dissolve drawer content onto the full-screen veil (zero snap)
      setPhase('exiting-drawer');

      // Step 2: Glide full-screen smoothly backward out through the wide-open doorway to the 4-door wall
      const tZoomOut = window.setTimeout(() => {
        setPhase('zooming-out');
      }, 300);

      // Step 3: Swing the open door leaf smoothly shut once back on the gallery floor
      const tCloseDoor = window.setTimeout(() => {
        setPhase('closing');
      }, 1240);

      if (afterExit?.type === 'door') {
        // Step 4 (Door switch): Let current door finish closing smoothly + calm beat, then open & enter the next door
        const tEnterNext = window.setTimeout(() => {
          startDoorEntrySequence(afterExit.nextDoorId);
        }, 2040);
        timersRef.current.push(tZoomOut, tCloseDoor, tEnterNext);
      } else {
        // Step 4 (Return to doors / Home / Story / Contact): Settle to idle, then smoothly scroll to destination
        const tIdle = window.setTimeout(() => {
          setPhase('idle');
          setActiveDoorId(null);
          if (afterExit) {
            window.requestAnimationFrame(finishAction);
          }
        }, 1960);
        timersRef.current.push(tZoomOut, tCloseDoor, tIdle);
      }
    },
    [
      phase,
      activeDoorId,
      clearTimers,
      prefersReducedMotion,
      startDoorEntrySequence,
      onNavigateHome,
      onNavigateToStory,
      onNavigateToContact,
    ]
  );

  const exitToDoors = useCallback(() => {
    exitDoorSmoothly();
  }, [exitDoorSmoothly]);

  // Switching to another door tab: smoothly exit current door first, close it, then smoothly open & enter target door
  const switchDoorFromOpen = useCallback(
    (nextDoorId: DoorId) => {
      if (phase !== 'open' || !activeDoorId || nextDoorId === activeDoorId) return;
      exitDoorSmoothly({ type: 'door', nextDoorId });
    },
    [phase, activeDoorId, exitDoorSmoothly]
  );

  const handleNavigateHomeFromDrawer = useCallback(() => {
    exitDoorSmoothly({ type: 'home' });
  }, [exitDoorSmoothly]);

  const handleNavigateToStoryFromDrawer = useCallback(() => {
    exitDoorSmoothly({ type: 'story' });
  }, [exitDoorSmoothly]);

  const handleNavigateToContactFromDrawer = useCallback(() => {
    exitDoorSmoothly({ type: 'contact' });
  }, [exitDoorSmoothly]);

  // Allow Hero/Sticky/Footer clicks to open any door smoothly with zero mid-scroll stutter
  useEffect(() => {
    if (!requestedDoorId) return;
    onRequestedDoorHandled();
    if (phase === 'open') {
      switchDoorFromOpen(requestedDoorId);
      return;
    }

    const section = document.getElementById('doors');
    if (!section) {
      enterDoor(requestedDoorId);
      return;
    }

    const rect = section.getBoundingClientRect();
    if (Math.abs(rect.top) < 18) {
      enterDoor(requestedDoorId);
      return;
    }

    section.scrollIntoView({ behavior: 'smooth', block: 'start' });

    const startTime = performance.now();
    let lastScrollY = window.scrollY;
    let settledFrames = 0;

    const waitForScrollSettle = () => {
      const currentTop = section.getBoundingClientRect().top;
      const elapsed = performance.now() - startTime;
      if (Math.abs(window.scrollY - lastScrollY) < 0.8) {
        settledFrames += 1;
      } else {
        settledFrames = 0;
      }
      lastScrollY = window.scrollY;

      if (Math.abs(currentTop) < 8 || (elapsed > 140 && settledFrames >= 3) || elapsed >= 720) {
        rafRef.current = null;
        enterDoor(requestedDoorId);
        return;
      }
      rafRef.current = window.requestAnimationFrame(waitForScrollSettle);
    };

    rafRef.current = window.requestAnimationFrame(waitForScrollSettle);
  }, [requestedDoorId, onRequestedDoorHandled, phase, enterDoor, switchDoorFromOpen]);

  const hoveredIndex = hoveredId
    ? DOORS_DATA.findIndex((d) => d.id === hoveredId)
    : -1;
  const hoveredDoor: DoorConfig | null =
    hoveredIndex >= 0 ? DOORS_DATA[hoveredIndex] : null;
  const isSpotlightActive = phase === 'idle' && hoveredDoor !== null;

  // Doors 0 & 1 show capability panel strictly on the RIGHT; Doors 2 & 3 strictly on the LEFT
  const panelSide: 'right' | 'left' = hoveredIndex <= 1 ? 'right' : 'left';
  const panelPositionClass =
    hoveredIndex === 0
      ? 'left-[28%] right-[6%]'
      : hoveredIndex === 1
        ? 'left-[51%] right-[5%]'
        : hoveredIndex === 2
          ? 'left-[5%] right-[51%]'
          : 'left-[6%] right-[28%]';

  const isWallZoomed =
    phase === 'zooming-in' || phase === 'open' || phase === 'exiting-drawer';
  const isPortalVeilMounted =
    phase === 'zooming-in' ||
    phase === 'open' ||
    phase === 'exiting-drawer' ||
    phase === 'zooming-out';
  const isPortalVeilOpaque =
    phase === 'zooming-in' || phase === 'open' || phase === 'exiting-drawer';

  const mobileActiveDoor = getDoorById(mobileSelectedId);

  return (
    <section
      id="doors"
      aria-label="My work, one door per skill"
      className="relative w-full h-[100dvh] min-h-[650px] lg:min-h-[760px] overflow-hidden flex flex-col justify-between bg-[#DDD8D3] dark:bg-[#191718] text-[#171515] dark:text-[#EFEBE6] transition-colors duration-300"
      style={{
        backgroundImage: isDark
          ? 'radial-gradient(ellipse 72% 55% at 50% 18%, rgba(46, 40, 42, 0.55) 0%, transparent 72%)'
          : 'radial-gradient(ellipse 75% 58% at 50% 20%, rgba(246, 243, 239, 0.65) 0%, transparent 74%)',
      }}
    >
      {/* Subtle architectural matte wall grain */}
      <div aria-hidden="true" className="hero-grain pointer-events-none absolute inset-0 z-0" />

      {/* Zoomable Doors Wall Container */}
      <motion.div
        ref={wallRef}
        initial={false}
        animate={
          isWallZoomed
            ? { scale: typeof window !== 'undefined' && window.innerWidth < 768 ? 4.8 : 7.6 }
            : { scale: 1 }
        }
        transition={
          phase === 'zooming-in'
            ? { duration: 0.94, ease: [0.32, 0.02, 0.16, 1] }
            : phase === 'zooming-out'
              ? { duration: 0.94, ease: [0.22, 1, 0.36, 1] }
              : { duration: 0.2 }
        }
        style={{
          transformOrigin: `${zoomOrigin.x} ${zoomOrigin.y}`,
        }}
        className={`relative z-10 flex-1 w-full flex flex-col justify-between pt-[82px] sm:pt-[96px] lg:pt-[116px] ${
          phase !== 'idle' ? 'will-change-transform pointer-events-none' : ''
        }`}
      >
        {/* Editorial Heading + Mobile Live-Synced Active Door Title, Subtitle & Pill Dots */}
        <div className="w-full px-6 sm:px-10 text-left md:text-center">
          <h2 className="text-[clamp(2.05rem,8.8vw,2.75rem)] md:text-[clamp(2.5rem,4.9vw,4.85rem)] font-bold tracking-[-0.042em] leading-[1.03] text-[#171515] dark:text-[#F0ECE8] text-balance">
            Magic happens behind the doors
          </h2>

          {/* Mobile (<768px) Active Door Header & Pagination Indicator ABOVE the doors (exact reference layout) */}
          <div className="md:hidden">
            <div className="mt-4 mb-3.5 h-px w-full bg-black/[0.1] dark:bg-white/[0.1]" />
            <div className="min-h-[50px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={mobileActiveDoor.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h3 className="text-[22px] font-bold tracking-[-0.03em] leading-[1.15] text-[#171515] dark:text-[#F2EEEA]">
                    {mobileActiveDoor.title}
                  </h3>
                  <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6963] dark:text-[#A39D97]">
                    {mobileActiveDoor.subtitle}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Pagination Pill Dots matching reference screenshot */}
            <div
              role="tablist"
              aria-label="Choose a door"
              className="mt-3.5 flex items-center gap-2"
            >
              {DOORS_DATA.map((d) => {
                const isSelected = d.id === mobileSelectedId;
                return (
                  <button
                    key={d.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={d.title}
                    onClick={() => scrollToMobileDoor(d.id)}
                    className={`h-[6px] rounded-full transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? 'w-7 bg-[#171515] dark:bg-[#F2EEEA]'
                        : 'w-[6px] bg-black/25 dark:bg-white/25'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <p className="mt-2 hidden md:block lg:hidden text-[11.5px] uppercase tracking-[0.14em] text-[#6E6862] dark:text-[#9C9690]">
            Tap any door to enter
          </p>
        </div>

        {/* Architectural 4-Door Wall + Hover Spotlight Overlay */}
        <div className="relative flex-1 w-full flex flex-col justify-end mt-4 sm:mt-6 lg:mt-4">
          <div
            onMouseLeave={() => setHoveredId(null)}
            className="relative z-10 w-full max-w-[1560px] mx-auto px-0 md:px-10 lg:px-[9.5%]"
          >
            {/* Mobile single-door full-width horizontal snap carousel (< 768px); Balanced 4-door wall on Tablet & Desktop (>= 768px) */}
            <div
              ref={carouselRef}
              onScroll={handleCarouselScroll}
              className="flex md:justify-between gap-0 md:gap-4 lg:gap-0 items-end overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-0 px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {DOORS_DATA.map((door) => {
                const isThisHovered = phase === 'idle' && hoveredId === door.id;
                const isOtherHovered = isSpotlightActive && hoveredId !== door.id;
                const isThisOpen =
                  activeDoorId === door.id &&
                  (phase === 'opening' ||
                    phase === 'zooming-in' ||
                    phase === 'open' ||
                    phase === 'exiting-drawer' ||
                    phase === 'zooming-out');

                return (
                  <div
                    key={door.id}
                    className="relative shrink-0 w-full md:w-[22%] lg:w-auto snap-center snap-always flex flex-col items-center"
                  >
                    {/* Soft warm architectural spotlight halo behind arch */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-x-10 -top-14 bottom-6 rounded-full transition-opacity duration-400"
                      style={{
                        opacity: isOtherHovered ? 0.12 : isThisHovered ? 1 : 0.88,
                        background: `radial-gradient(ellipse 68% 58% at 50% 34%, ${
                          isDark ? door.haloColorDark : door.haloColor
                        } 0%, transparent 72%)`,
                      }}
                    />

                    {/* Interactive Tall Slim Arched Door Frame (flush to floor, locked 1:2.26 ratio) */}
                    <motion.button
                      ref={(el) => {
                        doorRefs.current[door.id] = el;
                      }}
                      type="button"
                      onMouseEnter={() => {
                        if (phase === 'idle') setHoveredId(door.id);
                      }}
                      onMouseLeave={() => {
                        setHoveredId((prev) => (prev === door.id ? null : prev));
                      }}
                      onMouseMove={(e) => {
                        if (phase !== 'idle') return;
                        const rect = e.currentTarget.getBoundingClientRect();
                        setCursorPos({
                          x: e.clientX - rect.left,
                          y: e.clientY - rect.top,
                        });
                      }}
                      onFocus={() => {
                        if (phase === 'idle') {
                          setHoveredId(door.id);
                          setMobileSelectedId(door.id);
                        }
                      }}
                      onBlur={() => {
                        setHoveredId((prev) => (prev === door.id ? null : prev));
                      }}
                      onClick={() => {
                        setMobileSelectedId(door.id);
                        enterDoor(door.id);
                      }}
                      animate={{
                        opacity: isOtherHovered ? 0.09 : 1,
                        scale: isOtherHovered ? 0.99 : 1,
                      }}
                      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                      aria-label={`Enter ${door.title} door`}
                      className="group relative h-[min(48dvh,418px)] w-auto md:h-auto md:w-full lg:w-auto lg:h-[min(60dvh,550px)] aspect-[1/2.12] md:aspect-[1/2.26] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171515] dark:focus-visible:ring-[#EFEBE6] focus-visible:ring-offset-4 rounded-t-[999px]"
                    >
                      {/* Outer Stepped White / Slate Molded Arch Plaster Frame (left, top, right ONLY — flush bottom) */}
                      <div
                        className="relative h-full w-full rounded-t-[999px] px-[10px] pt-[10px] pb-0 sm:px-[11px] sm:pt-[11px] transition-shadow duration-300"
                        style={{
                          background: isDark
                            ? 'linear-gradient(180deg, #353133 0%, #272425 100%)'
                            : 'linear-gradient(180deg, #EAE8E5 0%, #DFDCD8 100%)',
                          boxShadow: isDark
                            ? '0 10px 28px rgba(0,0,0,0.55), inset 0 2px 2px rgba(255,255,255,0.08), inset 1px 0 0 rgba(255,255,255,0.05), inset -1px 0 0 rgba(255,255,255,0.05)'
                            : '0 8px 22px rgba(24,20,16,0.12), inset 0 2px 2px rgba(255,255,255,0.92), inset 0 0 0 1px rgba(0,0,0,0.06)',
                        }}
                      >
                        {/* Architectural Plinth Foot Moldings sitting flush on floor */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -left-[3px] bottom-0 w-[17px] h-[24px] rounded-tl-[2px]"
                          style={{
                            background: isDark
                              ? 'linear-gradient(180deg, #383436 0%, #292627 100%)'
                              : 'linear-gradient(180deg, #F4F2EF 0%, #E4E1DD 100%)',
                            boxShadow: isDark
                              ? 'inset 0 1px 0 rgba(255,255,255,0.08), -1px 0 3px rgba(0,0,0,0.45)'
                              : 'inset 0 1px 0 rgba(255,255,255,0.95), -1px 0 3px rgba(0,0,0,0.08)',
                          }}
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -right-[3px] bottom-0 w-[17px] h-[24px] rounded-tr-[2px]"
                          style={{
                            background: isDark
                              ? 'linear-gradient(180deg, #383436 0%, #292627 100%)'
                              : 'linear-gradient(180deg, #F4F2EF 0%, #E4E1DD 100%)',
                            boxShadow: isDark
                              ? 'inset 0 1px 0 rgba(255,255,255,0.08), 1px 0 3px rgba(0,0,0,0.45)'
                              : 'inset 0 1px 0 rgba(255,255,255,0.95), 1px 0 3px rgba(0,0,0,0.08)',
                          }}
                        />

                        {/* Inner Stepped Arch Molding & Luminous Doorway Portal (flush bottom) */}
                        <div
                          className="relative z-10 h-full w-full rounded-t-[999px] px-[5px] pt-[5px] pb-0"
                          style={{
                            background: isDark
                              ? 'linear-gradient(180deg, #252223 0%, #1C191A 100%)'
                              : 'linear-gradient(180deg, #F6F4F1 0%, #ECEAE6 100%)',
                            boxShadow: isDark
                              ? 'inset 0 2px 5px rgba(0,0,0,0.65), 0 0 0 1px rgba(0,0,0,0.35)'
                              : 'inset 0 1px 3px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.07)',
                          }}
                        >
                          {/* Doorway Portal Interior */}
                          <div
                            className="relative h-full w-full rounded-t-[999px] overflow-hidden"
                            style={{
                              background: isDark
                                ? 'linear-gradient(180deg, #332E30 0%, #242022 86%, #1D1A1C 100%)'
                                : 'linear-gradient(180deg, #FFFFFF 0%, #FDFBF8 82%, #F5F1EC 100%)',
                              boxShadow: isDark
                                ? 'inset -6px 0 14px rgba(0,0,0,0.45), inset 0 6px 14px rgba(0,0,0,0.35)'
                                : 'inset -5px 0 12px rgba(24,20,16,0.09), inset 0 4px 10px rgba(24,20,16,0.06)',
                            }}
                          >
                            {/* 3D Inward-Swinging Vertically-Fluted Door Leaf (left-hinge perspective + rotateY) */}
                            <div
                              style={{
                                transformOrigin: '0% 50%',
                                transform: `perspective(880px) rotateY(${
                                  isThisOpen
                                    ? 84
                                    : isThisHovered && !prefersReducedMotion
                                      ? 19
                                      : 0
                                }deg)`,
                                transition: isThisOpen
                                  ? 'transform 720ms cubic-bezier(0.22, 1, 0.36, 1)'
                                  : phase === 'closing'
                                    ? 'transform 720ms cubic-bezier(0.22, 1, 0.36, 1)'
                                    : 'transform 440ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 340ms ease',
                                backgroundColor: door.doorColor,
                                backgroundImage: [
                                  `repeating-linear-gradient(90deg, ${door.doorSlatsLight} 0px, ${door.doorSlatsLight} 1.5px, transparent 1.5px, transparent 4.5px, ${door.doorSlatsDark} 4.5px, ${door.doorSlatsDark} 6.5px)`,
                                  `linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.22) 100%)`,
                                  `linear-gradient(90deg, rgba(0,0,0,0.22) 0%, transparent 13%, transparent 87%, rgba(0,0,0,0.28) 100%)`,
                                ].join(', '),
                                boxShadow: isThisOpen
                                  ? '14px 0 32px rgba(0,0,0,0.38)'
                                  : isThisHovered
                                    ? '8px 4px 18px rgba(0,0,0,0.22), inset -2px 0 0 rgba(255,255,255,0.08)'
                                    : 'inset 0 2px 5px rgba(0,0,0,0.22)',
                              }}
                              className="relative h-full w-full rounded-t-[999px] will-change-transform"
                            >
                              {/* Subtle Recessed Inner Arch Panel Stile Border */}
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-[10px] bottom-[10px] rounded-t-[999px] border border-black/[0.22] shadow-[inset_0_1px_0_rgba(255,255,255,0.07)]"
                              />

                              {/* Brushed Brass Engraved Nameplate with Left & Right Screws */}
                              <div
                                className="absolute left-1/2 -translate-x-1/2 top-[27.5%] w-[76%] py-[7px] sm:py-[8px] px-2 rounded-[2.5px] flex flex-col items-center justify-center text-center"
                                style={{
                                  background:
                                    'linear-gradient(135deg, #F1E3B6 0%, #D9BF7D 34%, #B8964D 72%, #DFC686 100%)',
                                  boxShadow:
                                    '0 4px 10px rgba(0,0,0,0.36), inset 0 1px 0 rgba(255,250,232,0.88), inset 0 -1px 0 rgba(94,68,20,0.65)',
                                }}
                              >
                                <span
                                  aria-hidden="true"
                                  className="absolute left-[4.5px] top-1/2 -translate-y-1/2 w-[3px] h-[3px] rounded-full bg-[#6E5422] shadow-[inset_0_0.5px_1px_rgba(0,0,0,0.7),0_0.5px_0_rgba(255,244,210,0.65)]"
                                />
                                <span
                                  aria-hidden="true"
                                  className="absolute right-[4.5px] top-1/2 -translate-y-1/2 w-[3px] h-[3px] rounded-full bg-[#6E5422] shadow-[inset_0_0.5px_1px_rgba(0,0,0,0.7),0_0.5px_0_rgba(255,244,210,0.65)]"
                                />

                                <span className="font-sans text-[7.6px] sm:text-[8px] md:text-[7.6px] xl:text-[8.8px] font-bold uppercase tracking-[0.075em] leading-[1.26] text-[#281E09]">
                                  <span className="block">{door.nameplateLines[0]}</span>
                                  <span className="block">{door.nameplateLines[1]}</span>
                                </span>
                              </div>

                              {/* Sculpted Brass Lever Handle + Keyhole Escutcheon */}
                              <div
                                aria-hidden="true"
                                className="absolute right-[8%] top-[59.5%] flex flex-col items-end"
                              >
                                <div className="relative flex items-center justify-end">
                                  {/* Lever arm tilting smoothly downward on hover */}
                                  <motion.div
                                    animate={{
                                      rotate: isThisHovered || isThisOpen ? -11 : 0,
                                    }}
                                    transition={{
                                      type: 'spring',
                                      stiffness: 360,
                                      damping: 22,
                                    }}
                                    style={{
                                      transformOrigin: '88% 50%',
                                      background:
                                        'linear-gradient(180deg, #F6E9BE 0%, #D2B266 48%, #8F6E2B 100%)',
                                      boxShadow:
                                        '0 4px 8px rgba(0,0,0,0.44), inset 0 1px 0 rgba(255,252,235,0.8)',
                                    }}
                                    className="relative z-10 w-[34px] sm:w-[38px] h-[7px] rounded-full -mr-[9px]"
                                  />
                                  {/* Brass circular rosette */}
                                  <div
                                    className="w-[15px] h-[15px] sm:w-[16px] sm:h-[16px] rounded-full"
                                    style={{
                                      background:
                                        'radial-gradient(circle at 35% 30%, #FAF0CA 0%, #C9A657 55%, #75581E 100%)',
                                      boxShadow:
                                        '0 3px 7px rgba(0,0,0,0.46), inset 0 1px 1px rgba(255,250,225,0.8)',
                                    }}
                                  />
                                </div>

                                {/* Keyhole Escutcheon directly below rosette */}
                                <div
                                  className="mt-2.5 mr-[3px] w-[10px] h-[19px] rounded-full flex flex-col items-center justify-center"
                                  style={{
                                    background:
                                      'linear-gradient(145deg, #F2E2B2 0%, #C4A154 55%, #7A5C20 100%)',
                                    boxShadow:
                                      '0 3px 6px rgba(0,0,0,0.42), inset 0 1px 0 rgba(255,250,230,0.75)',
                                  }}
                                >
                                  <span className="block w-[3.5px] h-[3.5px] rounded-full bg-[#1C1406]" />
                                  <span className="block w-[2px] h-[5px] -mt-[1px] rounded-b-full bg-[#1C1406]" />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Desktop Pointer-Tracking "Click to enter" Pill */}
                      <AnimatePresence>
                        {isThisHovered && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.92 }}
                            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                            style={{
                              transform: `translate3d(${Math.max(
                                12,
                                Math.min(92, cursorPos.x - 52)
                              )}px, ${Math.max(
                                72,
                                Math.min(390, cursorPos.y - 18)
                              )}px, 0)`,
                            }}
                            className="hidden lg:inline-flex pointer-events-none absolute top-0 left-0 z-30 items-center justify-center px-4 py-2 rounded-full bg-[#151414]/92 text-[#F5F2EE] border border-white/14 shadow-[0_10px_24px_rgba(0,0,0,0.34)] text-[12px] font-medium tracking-[-0.01em] whitespace-nowrap backdrop-blur-sm"
                          >
                            Click to enter
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  </div>
                );
              })}
            </div>

            {/* Desktop Smart-Positioned Hover Capability Panel (mounts synchronously for active door — zero exit overlap) */}
            {isSpotlightActive && hoveredDoor && (
              <motion.div
                key={hoveredDoor.id}
                initial={{
                  opacity: 0,
                  x: panelSide === 'right' ? 18 : -18,
                }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className={`hidden lg:flex pointer-events-none absolute top-[14%] bottom-[10%] z-20 flex-col justify-center overflow-hidden ${panelPositionClass}`}
              >
                <div className="max-w-[440px] mx-auto w-full px-5">
                  <h3 className="text-[clamp(1.7rem,2.4vw,2.3rem)] font-bold tracking-[-0.035em] leading-[1.1] text-[#171515] dark:text-[#F2EEEA]">
                    {hoveredDoor.title}
                  </h3>
                  <p className="mt-2 font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#735A5E] dark:text-[#B59EA2]">
                    {hoveredDoor.subtitle}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {hoveredDoor.capabilities.map((bullet, idx) => (
                      <motion.li
                        key={bullet}
                        initial={{ opacity: 0, x: panelSide === 'right' ? 8 : -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: idx * 0.03,
                          duration: 0.2,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="flex items-start gap-3 text-[14px] xl:text-[15px] leading-[1.45] text-[#282523] dark:text-[#DBD6D0]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[2.5px] inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#685255] dark:bg-[#B8A3A6] text-white dark:text-[#161415]"
                        >
                          <Check className="h-[11px] w-[11px]" strokeWidth={2.8} />
                        </span>
                        <span>{bullet}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </div>

          {/* Architectural Beveled Baseboard + Diagonal-Lined Sunlit Floor Strip */}
          <div aria-hidden="true" className="relative z-0 w-full -mt-[24px]">
            {/* Sculpted wall baseboard flush behind bottom 24px of doors */}
            <div
              className="w-full h-[24px] border-t border-black/[0.09] dark:border-white/[0.08]"
              style={{
                background: isDark
                  ? 'linear-gradient(180deg, #2D2A2B 0%, #242122 45%, #1B191A 100%)'
                  : 'linear-gradient(180deg, #F3F1EE 0%, #E7E3DF 42%, #D7D2CD 100%)',
                boxShadow: isDark
                  ? 'inset 0 2px 3px rgba(255,255,255,0.06)'
                  : 'inset 0 2px 3px rgba(255,255,255,0.92)',
              }}
            />
            {/* Sunlit architectural floor with subtle angled tile/plank lines & warm left terracotta glow */}
            <div
              className="relative w-full h-[18px] md:h-[58px] overflow-hidden"
              style={{
                backgroundColor: isDark ? '#171516' : '#F4F1ED',
                backgroundImage: isDark
                  ? [
                      'linear-gradient(90deg, rgba(138, 76, 46, 0.38) 0%, rgba(112, 62, 38, 0.16) 19%, rgba(23, 21, 22, 0) 32%)',
                      'repeating-linear-gradient(64deg, transparent 0px, transparent 34px, rgba(255,255,255,0.028) 34px, rgba(255,255,255,0.028) 35px)',
                    ].join(', ')
                  : [
                      'linear-gradient(90deg, rgba(236, 178, 142, 0.92) 0%, rgba(239, 198, 172, 0.62) 18%, rgba(246, 243, 239, 0) 32%)',
                      'repeating-linear-gradient(64deg, transparent 0px, transparent 34px, rgba(0,0,0,0.032) 34px, rgba(0,0,0,0.032) 35px)',
                    ].join(', '),
                boxShadow: isDark
                  ? 'inset 0 5px 12px -6px rgba(0,0,0,0.55)'
                  : 'inset 0 5px 12px -7px rgba(0,0,0,0.16)',
              }}
            />
          </div>
        </div>
      </motion.div>

      {/* Full-Screen Luminous Portal Veil bridging Door Zoom-In / Zoom-Out and Showcase Drawer seamlessly */}
      <AnimatePresence>
        {isPortalVeilMounted && (
          <motion.div
            key="portal-veil"
            aria-hidden="true"
            initial={{ opacity: phase === 'zooming-in' ? 0 : 1 }}
            animate={{ opacity: isPortalVeilOpaque ? 1 : 0 }}
            exit={{ opacity: 0 }}
            transition={
              phase === 'zooming-in'
                ? { delay: 0.36, duration: 0.52, ease: [0.25, 0.1, 0.25, 1] }
                : phase === 'zooming-out'
                  ? { delay: 0.04, duration: 0.62, ease: [0.22, 1, 0.36, 1] }
                  : { duration: 0.2 }
            }
            className="pointer-events-none fixed inset-0 z-40 bg-[#E8E4E0] dark:bg-[#161415]"
            style={{
              backgroundImage: isDark
                ? 'radial-gradient(ellipse 68% 64% at 50% 48%, rgba(42, 37, 39, 0.45) 0%, transparent 72%)'
                : 'radial-gradient(ellipse 68% 64% at 50% 48%, rgba(255, 253, 250, 0.55) 0%, transparent 72%)',
            }}
          />
        )}
      </AnimatePresence>

      {/* Full-Page Rounded Showcase Drawer */}
      <AnimatePresence>
        {phase === 'open' && activeDoorId && (
          <DoorShowcaseDrawer
            activeDoorId={activeDoorId}
            isDark={isDark}
            clock={clock}
            onSelectDoor={switchDoorFromOpen}
            onCloseToDoors={exitToDoors}
            onNavigateHome={handleNavigateHomeFromDrawer}
            onNavigateToStory={handleNavigateToStoryFromDrawer}
            onNavigateToContact={handleNavigateToContactFromDrawer}
            onOpenCertificate={onOpenCertificate}
            onNotice={onNotice}
          />
        )}
      </AnimatePresence>
    </section>
  );
};
