import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowUp, ArrowUpRight, Award, Menu, X } from 'lucide-react';
import {
  DOORS_DATA,
  DoorConfig,
  DoorId,
  ProjectCardData,
  getDoorById,
} from '../data/doorsData';
import { CertificateId } from '../data/certificatesData';
import { HERO_CONTENT } from '../data/heroContent';
import { StudioDisplayMockup } from './StudioDisplayMockup';

interface DoorShowcaseDrawerProps {
  activeDoorId: DoorId;
  isDark: boolean;
  clock: { time: string; date: string };
  onSelectDoor: (doorId: DoorId) => void;
  onCloseToDoors: () => void;
  onNavigateHome: () => void;
  onNavigateToStory?: () => void;
  onNavigateToContact?: () => void;
  onOpenCertificate?: (certificateId: CertificateId) => void;
  onNotice?: (message: string) => void;
}

const StackingProjectCard: React.FC<{
  card: ProjectCardData;
  index: number;
  total: number;
  scrollProgress: number;
  isDark: boolean;
}> = React.memo(({ card, index, total, scrollProgress, isDark }) => {
  const prefersReducedMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  // Cards behind the currently scrolling card subtly scale down & dim cleanly
  const cardsAhead = Math.max(0, scrollProgress - index);
  const clampedCover = Math.min(1.6, cardsAhead);
  const isStackedBehind = !prefersReducedMotion && clampedCover > 0.02;
  const scale = isStackedBehind ? Math.max(0.92, 1 - clampedCover * 0.036) : 1;
  const dimOpacity = isStackedBehind ? Math.min(0.28, clampedCover * 0.14) : 0;
  const topOffset = 76 + index * 12;
  const allowHoverLift = isHovered && !prefersReducedMotion && clampedCover < 0.25;
  const liftY = allowHoverLift ? -6 : 0;

  // Keep transform strictly `undefined` at rest so Chromium uses crisp native subpixel rendering
  const cardTransform = isStackedBehind
    ? `translateY(${liftY}px) scale(${scale.toFixed(4)})`
    : liftY !== 0
      ? `translateY(${liftY}px)`
      : undefined;

  const primaryHref = card.liveUrl || card.githubUrl;
  const secondaryHref = card.liveUrl && card.githubUrl ? card.githubUrl : undefined;

  return (
    <div
      className="sticky"
      style={{
        top: `${topOffset}px`,
        zIndex: index + 1,
        marginBottom: index < total - 1 ? '28px' : '0px',
      }}
    >
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`relative rounded-[24px] sm:rounded-[30px] border bg-[#FAF8F5] dark:bg-[#1E1C1D] overflow-hidden antialiased transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          allowHoverLift
            ? 'border-black/[0.15] dark:border-white/[0.18]'
            : 'border-black/[0.08] dark:border-white/[0.1]'
        }`}
        style={{
          transform: cardTransform,
          transformOrigin: '50% 0%',
          boxShadow: isDark
            ? allowHoverLift
              ? '0 38px 80px -18px rgba(0, 0, 0, 0.88), 0 14px 30px -6px rgba(0, 0, 0, 0.56)'
              : '0 24px 60px -18px rgba(0, 0, 0, 0.72), 0 4px 16px -4px rgba(0, 0, 0, 0.42)'
            : allowHoverLift
              ? '0 34px 72px -18px rgba(24, 20, 16, 0.24), 0 12px 26px -8px rgba(24, 20, 16, 0.12)'
              : '0 20px 48px -18px rgba(24, 20, 16, 0.16), 0 4px 14px -6px rgba(24, 20, 16, 0.08)',
        }}
      >
        {/* Subtle depth dim only when newer card stacks over this card */}
        {dimOpacity > 0.005 && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-200"
            style={{
              opacity: dimOpacity,
              backgroundColor: isDark ? '#0B0A0A' : '#857F7A',
            }}
          />
        )}

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-5 sm:gap-7 lg:gap-10 p-5 sm:p-8 lg:p-14 xl:p-16">
          {/* Editorial Metadata Column (below monitor on mobile/tablet, left on desktop) */}
          <div className="order-2 lg:order-1 lg:col-span-5 flex flex-col items-start">
            <span className="font-mono text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6B6661] dark:text-[#A9A39D]">
              {card.eyebrow}
            </span>

            <h2 className="mt-2.5 sm:mt-3.5 text-[clamp(1.65rem,5.2vw,2.6rem)] font-bold tracking-[-0.035em] leading-[1.08] text-[#141212] dark:text-[#F5F2EE] text-balance">
              {card.title}
            </h2>

            {card.subtitle && (
              <p className="mt-2 text-[13.5px] sm:text-[14.5px] font-medium text-[#5E5954] dark:text-[#B2ACA6]">
                {card.subtitle}
              </p>
            )}

            <p className="mt-3.5 sm:mt-5 text-[14px] sm:text-[15.5px] leading-[1.64] text-[#3F3B38] dark:text-[#CFCAC4] max-w-[44ch]">
              {card.description}
            </p>

            {/* Crisp light-outline tag row */}
            <div className="mt-4 sm:mt-6 flex flex-wrap items-center gap-1.5 sm:gap-2">
              {card.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full border border-black/[0.11] dark:border-white/[0.13] bg-black/[0.025] dark:bg-white/[0.045] text-[11.5px] sm:text-[12px] font-medium text-[#46423E] dark:text-[#D5D0CA] whitespace-nowrap"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Action links */}
            <div className="mt-5 sm:mt-7 flex flex-wrap items-center gap-2.5 sm:gap-3">
              {primaryHref && (
                <a
                  href={primaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 sm:gap-2.5 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#151313] text-[#F8F6F2] dark:bg-[#F2EEEA] dark:text-[#151314] text-[13px] sm:text-[13.5px] font-medium tracking-[-0.01em] transition-all duration-200 hover:bg-black dark:hover:bg-white hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171515] dark:focus-visible:ring-[#ECE7E3] focus-visible:ring-offset-2"
                >
                  <span>{card.primaryLinkLabel ?? 'View project'}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}

              {secondaryHref && (
                <a
                  href={secondaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full border border-black/[0.14] dark:border-white/[0.16] text-[#171515] dark:text-[#F0ECE8] text-[13px] sm:text-[13.5px] font-medium tracking-[-0.01em] transition-colors duration-200 hover:bg-black/[0.04] dark:hover:bg-white/[0.08] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171515] dark:focus-visible:ring-[#ECE7E3]"
                >
                  <span>{card.secondaryLinkLabel ?? 'GitHub'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* Studio Display Monitor Column (on top on mobile/tablet, right on desktop) */}
          <div className="order-1 lg:order-2 lg:col-span-7 w-full">
            <StudioDisplayMockup
              variant={card.mockupVariant}
              title={card.title}
              previewImage={card.previewImage}
            />
          </div>
        </div>
      </div>
    </div>
  );
});

export const DoorShowcaseDrawer: React.FC<DoorShowcaseDrawerProps> = ({
  activeDoorId,
  isDark,
  clock,
  onSelectDoor,
  onCloseToDoors,
  onNavigateHome,
  onNavigateToStory,
  onNavigateToContact,
  onOpenCertificate,
  onNotice,
}) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const cardsSectionRef = useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const door: DoorConfig = getDoorById(activeDoorId);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (mobileMenuOpen) setMobileMenuOpen(false);
        else onCloseToDoors();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen, onCloseToDoors]);

  const scrollRafRef = useRef<number | null>(null);
  const lastProgressRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, []);

  const handleTabExitComplete = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: 'auto' });
      lastProgressRef.current = 0;
      setScrollProgress(0);
    }
  };

  const handleScroll = () => {
    if (scrollRafRef.current !== null) return;
    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = null;
      const scroller = scrollRef.current;
      const container = cardsSectionRef.current;
      if (!scroller || !container || !door.cards?.length) return;
      const startY = container.offsetTop - 90;
      const cardCount = door.cards.length;
      const scrollableSpan = Math.max(1, container.scrollHeight - scroller.clientHeight * 0.72);
      const raw = (scroller.scrollTop - startY) / scrollableSpan;
      const clamped = Math.max(0, Math.min(cardCount - 1, raw * (cardCount - 0.55)));
      if (Math.abs(clamped - lastProgressRef.current) > 0.008 || clamped === 0) {
        lastProgressRef.current = clamped;
        setScrollProgress(clamped);
      }
    });
  };

  const scrollToDrawerTop = () => {
    scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavItemClick = (id: string, label: string) => {
    setMobileMenuOpen(false);
    if (id === 'home') {
      onNavigateHome();
      return;
    }
    if (id === 'story' && onNavigateToStory) {
      onNavigateToStory();
      return;
    }
    if (id === 'contact' && onNavigateToContact) {
      onNavigateToContact();
      return;
    }
    const matchedDoor = DOORS_DATA.find(
      (d) =>
        (id === 'fullstack' && d.id === 'door-fullstack') ||
        (id === 'ai-ml' && d.id === 'door-ai') ||
        (id === 'cp' && d.id === 'door-cp') ||
        (id === 'hackathons' && d.id === 'door-hackathons')
    );
    if (matchedDoor) {
      onSelectDoor(matchedDoor.id);
      return;
    }
    onNotice?.(`${label} section will be built next`);
  };

  const isNavItemActive = (itemId: string) =>
    (itemId === 'fullstack' && activeDoorId === 'door-fullstack') ||
    (itemId === 'ai-ml' && activeDoorId === 'door-ai') ||
    (itemId === 'cp' && activeDoorId === 'door-cp') ||
    (itemId === 'hackathons' && activeDoorId === 'door-hackathons');

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${door.title} showcase`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 bg-[#E8E4E0] dark:bg-[#161415] text-[#171515] dark:text-[#ECE7E3] transition-colors duration-300"
    >
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="h-full w-full overflow-y-auto overflow-x-hidden overscroll-none"
      >
        {/* Persistent Top Navigation Bar matching reference screenshot */}
        <header className="sticky top-0 z-30 w-full bg-[#E8E4E0]/92 dark:bg-[#161415]/92 backdrop-blur-md border-b border-black/[0.06] dark:border-white/[0.08] px-5 sm:px-10 xl:px-[4.8vw] 2xl:px-[6.4vw] py-4 sm:py-5 flex items-center justify-between gap-4">
          <nav
            aria-label="Door showcase navigation"
            className="hidden xl:flex items-center gap-x-4 min-[1400px]:gap-x-6 2xl:gap-x-7 min-w-0"
          >
            {HERO_CONTENT.navItems.map((item) => {
              const active = isNavItemActive(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavItemClick(item.id, item.label)}
                  className={`text-[12px] min-[1400px]:text-[13px] 2xl:text-[13.5px] font-medium tracking-[-0.01em] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:underline underline-offset-[5px] ${
                    active
                      ? 'text-[#171515] dark:text-[#F2EEEA] underline decoration-[1.5px] underline-offset-[5px]'
                      : 'text-[#55514D] hover:text-[#171515] dark:text-[#ACA7A1] dark:hover:text-[#F2EEEA]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Mobile / Tablet Top Bar: "← Back to the doors" (left) + "≡ Menu" (right) matching reference */}
          <div className="flex xl:hidden items-center justify-between w-full gap-3">
            <button
              type="button"
              onClick={onCloseToDoors}
              className="inline-flex items-center gap-2 h-10 px-4 rounded-full border border-black/[0.12] dark:border-white/[0.14] bg-[#ECE8E3]/70 dark:bg-white/[0.04] text-[13px] font-medium text-[#171515] dark:text-[#F2EEEA] cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>Back to the doors</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open doors navigation menu"
              className="inline-flex items-center gap-2 h-10 px-4 rounded-full border border-black/[0.12] dark:border-white/[0.14] bg-[#ECE8E3]/70 dark:bg-white/[0.04] text-[13px] font-medium text-[#171515] dark:text-[#F2EEEA] cursor-pointer whitespace-nowrap"
            >
              <Menu className="w-4 h-4 shrink-0" />
              <span>Menu</span>
            </button>
          </div>

          {/* Desktop Synced Live Asia/Kolkata Clock Pill */}
          <div className="hidden xl:inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-black/[0.1] dark:border-white/[0.12] text-[12px] tracking-[-0.01em] whitespace-nowrap shrink-0">
            <span className="text-[#746F6B] dark:text-[#97928D]">
              Local time
            </span>
            <span className="font-semibold tabular-nums text-[#171515] dark:text-[#ECE7E3]">
              {clock.time}
            </span>
            <span
              aria-hidden="true"
              className="w-[3px] h-[3px] rounded-full bg-[#B4AFA9] dark:bg-[#6D6864] mx-0.5 shrink-0"
            />
            <span className="tabular-nums text-[#35322F] dark:text-[#D9D4CF]">
              {clock.date}
            </span>
          </div>
        </header>

        {/* Mobile Drawer Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 xl:hidden bg-black/45 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
            >
              <motion.nav
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', stiffness: 360, damping: 34 }}
                onClick={(e) => e.stopPropagation()}
                className="h-full w-[min(84vw,340px)] bg-[#EFEBE7] dark:bg-[#181617] border-r border-black/10 dark:border-white/10 p-6 flex flex-col justify-between shadow-2xl"
              >
                <div>
                  <div className="flex items-center justify-between pb-5 border-b border-black/10 dark:border-white/10">
                    <span className="text-[15px] font-semibold">Switch Door</span>
                    <button
                      type="button"
                      onClick={() => setMobileMenuOpen(false)}
                      aria-label="Close menu"
                      className="w-9 h-9 rounded-full flex items-center justify-center border border-black/10 dark:border-white/10 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <ul className="mt-5 space-y-1">
                    {HERO_CONTENT.navItems.map((item) => {
                      const active = isNavItemActive(item.id);
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => handleNavItemClick(item.id, item.label)}
                            className={`w-full text-left py-3 px-3 rounded-xl text-[15px] font-medium cursor-pointer transition-colors ${
                              active
                                ? 'bg-black/[0.07] dark:bg-white/[0.1] text-[#171515] dark:text-[#F2EEEA]'
                                : 'text-[#5A5652] dark:text-[#A9A49F]'
                            }`}
                          >
                            {item.label}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onCloseToDoors();
                  }}
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#171515] text-[#F5F2EE] dark:bg-[#ECE7E3] dark:text-[#151314] text-[13px] font-medium cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to the doors</span>
                </button>
              </motion.nav>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Showcase Content */}
        <AnimatePresence mode="wait" onExitComplete={handleTabExitComplete}>
          <motion.div
            key={door.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-[1340px] mx-auto px-5 sm:px-10 lg:px-14 pt-8 sm:pt-12 pb-32"
          >
          {/* Giant Door Section Title & Summary */}
          <div className="mb-10 sm:mb-14">
            <h1 className="text-[clamp(2.55rem,6vw,5.15rem)] font-bold tracking-[-0.04em] leading-[1.01] text-[#171515] dark:text-[#F2EEEA]">
              {door.title}
            </h1>
            <p className="mt-4 sm:mt-5 max-w-[58ch] text-[15px] sm:text-[16.5px] leading-[1.65] text-[#55504B] dark:text-[#A8A39D]">
              {door.summary}
            </p>
          </div>

          {/* Doors 1, 2, 3: Sticky Stacking Showcase Cards */}
          {door.cards && door.cards.length > 0 && (
            <div ref={cardsSectionRef} className="relative">
              {door.cards.map((card, idx) => (
                <StackingProjectCard
                  key={card.id}
                  card={card}
                  index={idx}
                  total={door.cards!.length}
                  scrollProgress={scrollProgress}
                  isDark={isDark}
                />
              ))}
            </div>
          )}

          {/* Door 4: Separated Hackathons & Open-Source / Campus Contributions */}
          {door.hackathons && door.contributions && (
            <div className="space-y-14 sm:space-y-16">
              {/* Subsection 1: Hackathons */}
              <section aria-labelledby="hackathons-heading">
                <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-black/[0.08] dark:border-white/[0.1]">
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#7A7570] dark:text-[#9D9791]">
                      Rapid Prototyping
                    </p>
                    <h2
                      id="hackathons-heading"
                      className="mt-1.5 text-[clamp(1.6rem,2.8vw,2.35rem)] font-bold tracking-[-0.03em]"
                    >
                      Hackathons
                    </h2>
                  </div>
                  <span className="font-mono text-[12px] tabular-nums text-[#7A7570] dark:text-[#9D9791] whitespace-nowrap">
                    0{door.hackathons.length} Builds
                  </span>
                </div>

                <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                  {door.hackathons.map((item, idx) => (
                    <article
                      key={item.id}
                      className="rounded-[24px] border border-black/[0.08] dark:border-white/[0.1] hover:border-black/[0.15] dark:hover:border-white/[0.18] bg-[#FAF8F5] dark:bg-[#1E1C1D] p-6 sm:p-8 flex flex-col justify-between antialiased shadow-[0_14px_34px_-16px_rgba(24,20,16,0.14),0_2px_8px_-2px_rgba(24,20,16,0.06)] hover:shadow-[0_28px_60px_-16px_rgba(24,20,16,0.22),0_10px_24px_-8px_rgba(24,20,16,0.12)] dark:shadow-[0_18px_42px_-16px_rgba(0,0,0,0.62)] dark:hover:shadow-[0_32px_68px_-16px_rgba(0,0,0,0.84),0_12px_26px_-6px_rgba(0,0,0,0.55)] transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 motion-reduce:hover:translate-y-0"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#6B6661] dark:text-[#A9A39D]">
                            {item.eyebrow}
                          </span>
                          <span className="font-mono text-[11px] font-semibold tabular-nums text-[#8A847E] dark:text-[#8E8983]">
                            0{idx + 1}
                          </span>
                        </div>
                        <h3 className="mt-2.5 text-[21px] sm:text-[24px] font-bold tracking-[-0.025em] leading-[1.15] text-[#141212] dark:text-[#F5F2EE]">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-[14px] font-semibold text-[#8E4B27] dark:text-[#E5A379]">
                          {item.projectTitle}
                        </p>
                        <p className="mt-3.5 text-[14.5px] leading-[1.66] text-[#3F3B38] dark:text-[#CFCAC4]">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-6 pt-5 border-t border-black/[0.08] dark:border-white/[0.1] flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap gap-1.5">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-3 py-1 rounded-full border border-black/[0.11] dark:border-white/[0.13] bg-black/[0.02] dark:bg-white/[0.04] text-[11.5px] font-medium text-[#46423E] dark:text-[#D5D0CA]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          {item.certificateId && onOpenCertificate && (
                            <button
                              type="button"
                              onClick={() => onOpenCertificate(item.certificateId!)}
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-black/[0.14] dark:border-white/[0.16] text-[#171515] dark:text-[#F0ECE8] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] text-[12.5px] font-medium transition-colors cursor-pointer whitespace-nowrap"
                            >
                              <Award className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />
                              <span>See certificate</span>
                            </button>
                          )}
                          {item.repoUrl && (
                            <a
                              href={item.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#151313] text-[#F8F6F2] dark:bg-[#F2EEEA] dark:text-[#151314] text-[12.5px] font-medium hover:bg-black dark:hover:bg-white transition-colors whitespace-nowrap"
                            >
                              <span>GitHub</span>
                              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              {/* Subsection 2: Open-Source & Campus Contributions */}
              <section aria-labelledby="contributions-heading">
                <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-black/[0.08] dark:border-white/[0.1]">
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#6B6661] dark:text-[#A9A39D]">
                      Community &amp; Building in Public
                    </p>
                    <h2
                      id="contributions-heading"
                      className="mt-1.5 text-[clamp(1.6rem,2.8vw,2.35rem)] font-bold tracking-[-0.03em]"
                    >
                      Open-Source &amp; Campus Contributions
                    </h2>
                  </div>
                  <span className="font-mono text-[12px] tabular-nums text-[#6B6661] dark:text-[#A9A39D] whitespace-nowrap">
                    0{door.contributions.length} Roles
                  </span>
                </div>

                <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                  {door.contributions.map((item, idx) => (
                    <article
                      key={item.id}
                      className="rounded-[24px] border border-black/[0.08] dark:border-white/[0.1] hover:border-black/[0.15] dark:hover:border-white/[0.18] bg-[#FAF8F5] dark:bg-[#1E1C1D] p-6 sm:p-8 flex flex-col justify-between antialiased shadow-[0_14px_34px_-16px_rgba(24,20,16,0.14),0_2px_8px_-2px_rgba(24,20,16,0.06)] hover:shadow-[0_28px_60px_-16px_rgba(24,20,16,0.22),0_10px_24px_-8px_rgba(24,20,16,0.12)] dark:shadow-[0_18px_42px_-16px_rgba(0,0,0,0.62)] dark:hover:shadow-[0_32px_68px_-16px_rgba(0,0,0,0.84),0_12px_26px_-6px_rgba(0,0,0,0.55)] transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 motion-reduce:hover:translate-y-0"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#6B6661] dark:text-[#A9A39D]">
                            {item.eyebrow}
                          </span>
                          <span className="font-mono text-[11px] font-semibold tabular-nums text-[#8A847E] dark:text-[#8E8983]">
                            0{idx + 1}
                          </span>
                        </div>
                        <h3 className="mt-2.5 text-[21px] sm:text-[24px] font-bold tracking-[-0.025em] leading-[1.16] text-[#141212] dark:text-[#F5F2EE]">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-[14px] font-medium text-[#5E5954] dark:text-[#B2ACA6]">
                          {item.role}
                          {item.period ? ` · ${item.period}` : ''}
                        </p>
                        <p className="mt-3.5 text-[14.5px] leading-[1.66] text-[#3F3B38] dark:text-[#CFCAC4]">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-6 pt-5 border-t border-black/[0.08] dark:border-white/[0.1] flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap gap-1.5">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-3 py-1 rounded-full border border-black/[0.11] dark:border-white/[0.13] bg-black/[0.02] dark:bg-white/[0.04] text-[11.5px] font-medium text-[#46423E] dark:text-[#D5D0CA]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        {item.certificateId && onOpenCertificate && (
                          <button
                            type="button"
                            onClick={() => onOpenCertificate(item.certificateId!)}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-black/[0.14] dark:border-white/[0.16] text-[#171515] dark:text-[#F0ECE8] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] text-[12.5px] font-medium transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <Award className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />
                            <span>See certificate</span>
                          </button>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            </div>
          )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Persistent Floating Bottom-Left "← Back to the doors" Pill (Desktop only — mobile/tablet has it in top header) */}
      <button
        type="button"
        onClick={onCloseToDoors}
        className="hidden xl:inline-flex fixed left-8 bottom-6 z-40 items-center gap-2.5 px-6 py-3 rounded-full bg-[#ECE8E3]/92 dark:bg-[#232122]/92 text-[#171515] dark:text-[#F2EEEA] border border-black/[0.1] dark:border-white/[0.14] backdrop-blur-md shadow-[0_12px_30px_-8px_rgba(0,0,0,0.22)] text-[13.5px] font-medium tracking-[-0.01em] transition-all duration-200 hover:bg-white dark:hover:bg-[#2E2B2C] hover:-translate-y-0.5 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171515] dark:focus-visible:ring-[#ECE7E3]"
      >
        <ArrowLeft className="w-4 h-4 shrink-0" />
        <span>Back to the doors</span>
      </button>

      {/* Persistent Floating Bottom-Right Circular "↑" Button */}
      <button
        type="button"
        onClick={scrollToDrawerTop}
        aria-label="Scroll to top of showcase"
        className="fixed right-5 sm:right-8 bottom-6 z-40 w-12 h-12 rounded-full bg-[#171515] text-[#F5F2EE] dark:bg-[#ECE7E3] dark:text-[#151314] shadow-[0_12px_28px_-6px_rgba(0,0,0,0.34)] flex items-center justify-center transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171515] dark:focus-visible:ring-[#ECE7E3] focus-visible:ring-offset-2"
      >
        <ArrowUp className="w-4 h-4" />
      </button>
    </motion.div>
  );
};
