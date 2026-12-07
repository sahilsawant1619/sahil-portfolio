import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { HERO_CONTENT } from '../data/heroContent';
import { DoorId } from '../data/doorsData';
import { SpiralNotepad } from './SpiralNotepad';
import { HeroPortrait } from './HeroPortrait';

interface HeroSectionProps {
  isDark: boolean;
  clock: { time: string; date: string };
  preloaderActive?: boolean;
  headerScrolled: boolean;
  showcaseOpen: boolean;
  onSelectDoor: (doorId: DoorId) => void;
  onScrollToDoors: () => void;
  onScrollToStory: () => void;
  onScrollToContact: () => void;
  onOpenAbilityCard: () => void;
  onOpenConnect: () => void;
  onPortraitChange?: (url: string) => void;
  onNotice: (message: string) => void;
}

const NAV_TO_DOOR: Partial<Record<string, DoorId>> = {
  fullstack: 'door-fullstack',
  'ai-ml': 'door-ai',
  cp: 'door-cp',
  hackathons: 'door-hackathons',
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  isDark,
  clock,
  preloaderActive = false,
  headerScrolled,
  showcaseOpen,
  onSelectDoor,
  onScrollToDoors,
  onScrollToStory,
  onScrollToContact,
  onOpenAbilityCard,
  onOpenConnect,
  onPortraitChange,
  onNotice,
}) => {
  const [activeNav, setActiveNav] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (id: string, label: string) => {
    setActiveNav(id);
    setMobileMenuOpen(false);
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (id === 'story') {
      onScrollToStory();
      return;
    }
    if (id === 'contact') {
      onScrollToContact();
      return;
    }
    const doorId = NAV_TO_DOOR[id];
    if (doorId) {
      onSelectDoor(doorId);
      return;
    }
    onNotice(`${label} section will connect here next`);
  };

  return (
    <section
      id="home"
      aria-label="Hero section"
      className="hero-canvas relative min-h-[100dvh] lg:h-[100dvh] lg:min-h-[660px] w-full overflow-hidden flex flex-col justify-between"
    >
      {/* Subtle architectural paper / matte charcoal grain */}
      <div aria-hidden="true" className="hero-grain pointer-events-none absolute inset-0 z-0" />

      {/* Top Navigation Bar — immediately frosts on scroll so it never collides transparently with content */}
      {!showcaseOpen && (
        <header
          className={`fixed top-0 inset-x-0 z-30 w-full px-4 sm:px-8 xl:pl-[4.8vw] xl:pr-[7.6vw] 2xl:pl-[6.4vw] 2xl:pr-[8.6vw] flex items-center justify-between gap-3 sm:gap-4 transition-[padding,background-color,border-color,box-shadow] duration-250 ${
            headerScrolled
              ? 'py-3 sm:py-3.5 bg-[#E9E5E1]/95 dark:bg-[#191718]/95 backdrop-blur-md border-b border-black/[0.08] dark:border-white/[0.09] shadow-[0_8px_24px_-12px_rgba(0,0,0,0.14)]'
              : 'pt-4 sm:pt-6 pb-2.5 bg-transparent border-b border-transparent'
          }`}
        >
          {/* Desktop single-row navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-x-3.5 min-[1400px]:gap-x-5 2xl:gap-x-7 min-w-0"
          >
            {HERO_CONTENT.navItems.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id, item.label);
                  }}
                  className={`text-[11.75px] min-[1400px]:text-[12.8px] 2xl:text-[13.5px] font-medium tracking-[-0.01em] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:underline underline-offset-4 ${
                    isActive
                      ? 'text-[#171515] dark:text-[#F0ECE8]'
                      : 'text-[#4C4844] hover:text-[#171515] dark:text-[#B5B0AA] dark:hover:text-[#F0ECE8]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Mobile / Tablet compact navigation trigger */}
          <div className="flex xl:hidden items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex items-center justify-center sm:gap-2 w-11 h-11 sm:w-auto sm:h-10 sm:px-3.5 rounded-[14px] sm:rounded-full border border-[var(--hero-border-soft)] text-[13px] font-medium text-[var(--hero-ink-primary)] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {mobileMenuOpen ? <X className="w-[18px] h-[18px] sm:w-4 sm:h-4" /> : <Menu className="w-[18px] h-[18px] sm:w-4 sm:h-4" />}
              <span className="hidden sm:inline">Menu</span>
            </button>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('home', 'Home');
              }}
              className="hidden sm:inline-block text-[13.5px] font-medium tracking-[-0.01em] text-[var(--hero-ink-primary)] whitespace-nowrap shrink-0"
            >
              Home
            </a>
          </div>

          {/* Live Asia/Kolkata Clock Pill */}
          <div
            aria-label={`Local time in Kolhapur, India: ${clock.time}, ${clock.date}`}
            className="mr-8 sm:mr-14 xl:mr-0 inline-flex items-center gap-2 sm:gap-2.5 px-4 sm:px-5 py-2 rounded-full border border-[var(--hero-border-soft)] bg-transparent text-[12px] 2xl:text-[12.5px] tracking-[-0.01em] whitespace-nowrap shrink-0 transition-colors duration-300"
          >
            <span className="text-[#746F6B] dark:text-[#97928D]">
              Local time
            </span>
            <span className="font-semibold tabular-nums text-[#171515] dark:text-[#ECE7E3]">
              {clock.time}
            </span>
            <span
              aria-hidden="true"
              className="hidden sm:inline-block w-[3px] h-[3px] rounded-full bg-[#B4AFA9] dark:bg-[#6D6864] mx-0.5 shrink-0"
            />
            <span className="hidden sm:inline tabular-nums text-[#35322F] dark:text-[#D9D4CF]">
              {clock.date}
            </span>
          </div>
        </header>
      )}

      {/* Spacer reserving header height inside Hero flex column */}
      <div aria-hidden="true" className="h-[68px] sm:h-[78px] shrink-0" />

      {/* Responsive Mobile / Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 xl:hidden bg-black/45 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              className="h-full w-[min(84vw,340px)] bg-[#EFEBE7] dark:bg-[#181617] border-r border-[var(--hero-border)] p-6 flex flex-col justify-between shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[var(--hero-border)]">
                  <span className="text-[15px] font-semibold tracking-[-0.02em] text-[var(--hero-ink-primary)]">
                    {HERO_CONTENT.fullName}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-10 h-10 rounded-full flex items-center justify-center border border-[var(--hero-border)] text-[var(--hero-ink-primary)] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <ul className="mt-6 flex flex-col gap-1">
                  {HERO_CONTENT.navItems.map((item, idx) => {
                    const isActive = activeNav === item.id;
                    return (
                      <motion.li
                        key={item.id}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.035, duration: 0.22 }}
                      >
                        <a
                          href={item.href}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNavClick(item.id, item.label);
                          }}
                          className={`block py-3 px-3 rounded-xl text-[16px] font-medium tracking-[-0.015em] transition-colors ${
                            isActive
                              ? 'bg-black/[0.06] dark:bg-white/[0.08] text-[var(--hero-ink-primary)]'
                              : 'text-[#55514D] dark:text-[#A9A49F] hover:text-[var(--hero-ink-primary)]'
                          }`}
                        >
                          {item.label}
                        </a>
                      </motion.li>
                    );
                  })}
                </ul>
              </div>

              <div className="pt-5 border-t border-[var(--hero-border)] text-[11px] uppercase tracking-[0.06em] text-[var(--hero-ink-subtle)] space-y-1">
                <p>{HERO_CONTENT.footer.availability}</p>
                <p>{HERO_CONTENT.footer.location}</p>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Split Hero Composition */}
      <main className="relative z-10 flex-1 w-full px-5 sm:px-10 lg:px-[6vw] xl:px-[4.8vw] 2xl:px-[6.4vw] grid grid-cols-1 lg:grid-cols-12 items-end gap-6 lg:gap-0 min-h-0">
        {/* Left Column: Eyebrow, Two-Tone Display Headline, 3D Spiral Flip Notepad, CTA Buttons */}
        <div className="lg:col-span-7 flex flex-col items-start justify-center self-center pt-4 pb-2 sm:pt-6 lg:py-0 lg:-mt-2 min-w-0">
          {/* Eyebrow / Tagline */}
          <div className="inline-flex items-center gap-2 mb-4 sm:mb-6">
            <span
              aria-hidden="true"
              className="w-[5.5px] h-[5.5px] rounded-full bg-[var(--hero-dot)] shrink-0"
            />
            <span className="text-[12.5px] sm:text-[13.5px] font-medium tracking-[-0.01em] text-[#4E4A46] dark:text-[#ACA7A2]">
              {HERO_CONTENT.eyebrow}
            </span>
          </div>

          {/* Giant Two-Tone Display Headline */}
          <h1 className="font-bold tracking-[-0.04em] leading-[1.03] text-[clamp(2.85rem,5.75vw,5.45rem)] select-text">
            <span className="block text-[var(--hero-ink-primary)] transition-colors duration-300">
              {HERO_CONTENT.greetingPrefix} {HERO_CONTENT.firstName}.
            </span>
            <span className="block font-semibold text-[var(--hero-ink-muted)] transition-colors duration-300 mt-0.5">
              {HERO_CONTENT.roleLead}
            </span>
          </h1>

          {/* Tilted 3D Double-Sided Spiral Flip Notepad */}
          <div className="w-full mt-2.5 sm:mt-3.5 mb-5 sm:mb-7 lg:mb-8">
            <SpiralNotepad
              roles={HERO_CONTENT.roles}
              autoFlipMs={3200}
              paused={preloaderActive}
            />
          </div>

          {/* Primary & Secondary Action Pills */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-3.5">
            <button
              type="button"
              onClick={onOpenConnect}
              className="group inline-flex items-center gap-3.5 sm:gap-4 pl-6 sm:pl-7 pr-[6px] py-[6px] h-[48px] sm:h-[50px] rounded-full bg-[#171515] text-[#F5F2EE] dark:bg-[#ECE7E3] dark:text-[#151314] text-[13px] sm:text-[14px] font-medium tracking-[-0.01em] shadow-[0_6px_18px_rgba(0,0,0,0.12)] transition-all duration-200 hover:bg-black dark:hover:bg-white active:scale-[0.985] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171515] dark:focus-visible:ring-[#ECE7E3] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--hero-bg-base)]"
            >
              <span>{HERO_CONTENT.ctas.primary}</span>
              <span className="w-[36px] h-[36px] sm:w-[38px] sm:h-[38px] rounded-full bg-[#F5F2EE] text-[#171515] dark:bg-[#171515] dark:text-[#ECE7E3] flex items-center justify-center shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-[1.5px]">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-200 ease-out group-hover:translate-x-[2px]"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </button>

            <button
              type="button"
              onClick={onScrollToDoors}
              className="inline-flex items-center justify-center px-6 sm:px-8 h-[48px] sm:h-[50px] rounded-full border border-[var(--hero-border)] bg-transparent text-[var(--hero-ink-primary)] text-[13px] sm:text-[14px] font-medium tracking-[-0.01em] transition-colors duration-200 hover:bg-black/[0.045] dark:hover:bg-white/[0.07] active:scale-[0.985] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171515] dark:focus-visible:ring-[#ECE7E3] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--hero-bg-base)]"
            >
              {HERO_CONTENT.ctas.secondary}
            </button>
          </div>
        </div>

        {/* Right Column: Waist-Up Cutout Portrait (flush to bottom hairline divider) */}
        <div className="lg:col-span-5 relative h-[300px] sm:h-[380px] md:h-[420px] lg:h-full w-full flex items-end justify-center lg:justify-end self-end lg:pr-[1.2vw] min-h-0">
          <HeroPortrait
            portraitUrl={HERO_CONTENT.portraitUrl}
            fullName={HERO_CONTENT.fullName}
            isDark={isDark}
            abilityCardLabel={HERO_CONTENT.ctas.abilityCard}
            onOpenAbilityCard={onOpenAbilityCard}
            onPortraitChange={onPortraitChange}
          />
        </div>
      </main>

      {/* Bottom 3-Column Hairline Metadata Bar */}
      <footer className="relative z-20 w-full border-t border-[var(--hero-border)] px-5 sm:px-10 lg:px-[6vw] xl:px-[4.8vw] 2xl:px-[6.4vw] py-4 sm:py-[18px] transition-colors duration-300">
        <div className="grid grid-cols-2 sm:grid-cols-3 items-center gap-3 text-[10px] sm:text-[11px] font-medium tracking-[0.06em] uppercase text-[#4B4744] dark:text-[#A5A09B]">
          <span className="justify-self-start whitespace-nowrap">
            {HERO_CONTENT.footer.availability}
          </span>
          <span className="hidden sm:block justify-self-center text-center whitespace-nowrap">
            {HERO_CONTENT.footer.location}
          </span>
          <button
            type="button"
            onClick={onScrollToDoors}
            className="justify-self-end inline-flex items-center gap-1.5 uppercase tracking-[0.06em] hover:text-[var(--hero-ink-primary)] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:underline underline-offset-4"
          >
            <span>{HERO_CONTENT.footer.scrollLabel}</span>
            <svg
              width="11"
              height="11"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="scroll-arrow-bob shrink-0"
              aria-hidden="true"
            >
              <path d="M12 5v14" />
              <path d="m19 12-7 7-7-7" />
            </svg>
          </button>
        </div>
      </footer>
    </section>
  );
};
