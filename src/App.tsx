import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { HERO_CONTENT } from './data/heroContent';
import { DoorId } from './data/doorsData';
import { CertificateId } from './data/certificatesData';
import { HeroSection } from './components/HeroSection';
import { DoorsSection } from './components/DoorsSection';
import { MyStorySection } from './components/MyStorySection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { IntroPreloader } from './components/IntroPreloader';
import { PullCordToggle } from './components/PullCordToggle';
import { AbilityCardModal } from './components/AbilityCardModal';
import { ConnectModal } from './components/ConnectModal';
import { CertificateModal } from './components/CertificateModal';

interface FormattedClock {
  time: string;
  date: string;
}

function getKolkataClock(): FormattedClock {
  const now = new Date();
  const time = new Intl.DateTimeFormat('en-US', {
    timeZone: HERO_CONTENT.timezone,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
    .format(now)
    .replace(/[\s\u00A0\u202F]+/g, '')
    .toLowerCase();

  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: HERO_CONTENT.timezone,
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).formatToParts(now);

  const day = parts.find((p) => p.type === 'day')?.value ?? '';
  const month = parts.find((p) => p.type === 'month')?.value ?? '';
  const year = parts.find((p) => p.type === 'year')?.value ?? '';

  return {
    time,
    date: `${day} ${month}, ${year}`,
  };
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(false);
  const [showPreloader, setShowPreloader] = useState<boolean>(true);
  const [heroRevealed, setHeroRevealed] = useState<boolean>(false);
  const [clock, setClock] = useState<FormattedClock>(() => getKolkataClock());
  const [headerScrolled, setHeaderScrolled] = useState<boolean>(false);
  const [scrolledPastHero, setScrolledPastHero] = useState<boolean>(false);
  const [inContactFooter, setInContactFooter] = useState<boolean>(false);
  const [requestedDoorId, setRequestedDoorId] = useState<DoorId | null>(null);
  const [showcaseOpen, setShowcaseOpen] = useState<boolean>(false);
  const [abilityCardOpen, setAbilityCardOpen] = useState<boolean>(false);
  const [connectModalOpen, setConnectModalOpen] = useState<boolean>(false);
  const [activeCertificateId, setActiveCertificateId] = useState<CertificateId | null>(null);
  const [customPortraitUrl, setCustomPortraitUrl] = useState<string>('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const tick = () => setClock(getKolkataClock());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
    }
  }, [isDark]);

  useEffect(() => {
    let rafId = 0;

    const updateScrollFlags = () => {
      rafId = 0;
      const y = window.scrollY;
      setHeaderScrolled(y > 24);
      setScrolledPastHero(y > window.innerHeight * 0.65);
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        const rect = contactEl.getBoundingClientRect();
        setInContactFooter(rect.top < window.innerHeight * 0.55);
      }
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateScrollFlags);
    };

    updateScrollFlags();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!showPreloader) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [showPreloader]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showNotice = useCallback((msg: string) => {
    setFeedback(msg);
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setFeedback(null);
      toastTimerRef.current = null;
    }, 2600);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  const handleRevealStart = useCallback(() => {
    setHeroRevealed(true);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setHeroRevealed(true);
    setShowPreloader(false);
  }, []);

  const handleScrollToDoors = useCallback(() => {
    document.getElementById('doors')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleScrollToStory = useCallback(() => {
    document.getElementById('story')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleScrollToContact = useCallback(() => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleNavigateHome = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
      {/* Persistent Braided Pull-Cord Light/Dark Toggle (hidden while full-screen modal/drawer is open) */}
      {!showcaseOpen && !abilityCardOpen && !connectModalOpen && !activeCertificateId && (
        <PullCordToggle isDark={isDark} onToggle={handleToggleTheme} />
      )}

      <HeroSection
        isDark={isDark}
        clock={clock}
        preloaderActive={!heroRevealed}
        headerScrolled={headerScrolled}
        showcaseOpen={showcaseOpen}
        onSelectDoor={(doorId) => setRequestedDoorId(doorId)}
        onScrollToDoors={handleScrollToDoors}
        onScrollToStory={handleScrollToStory}
        onScrollToContact={handleScrollToContact}
        onOpenAbilityCard={() => setAbilityCardOpen(true)}
        onOpenConnect={() => setConnectModalOpen(true)}
        onPortraitChange={setCustomPortraitUrl}
        onNotice={showNotice}
      />

      <DoorsSection
        isDark={isDark}
        clock={clock}
        requestedDoorId={requestedDoorId}
        onRequestedDoorHandled={() => setRequestedDoorId(null)}
        onNavigateHome={handleNavigateHome}
        onNavigateToStory={handleScrollToStory}
        onNavigateToContact={handleScrollToContact}
        onOpenCertificate={setActiveCertificateId}
        onNotice={showNotice}
        onShowcaseOpenChange={setShowcaseOpen}
      />

      <MyStorySection
        isDark={isDark}
        onOpenCertificate={setActiveCertificateId}
      />

      <ContactFooterSection
        isDark={isDark}
        clock={clock}
        onSelectDoor={(doorId) => setRequestedDoorId(doorId)}
        onSeeWork={handleScrollToDoors}
        onNavigateHome={handleNavigateHome}
        onNavigateToStory={handleScrollToStory}
        onConnectClick={() => setConnectModalOpen(true)}
      />

      {/* Circular Floating Back-to-Top Button when scrolled past Hero (hidden inside Contact footer or modals) */}
      <AnimatePresence>
        {scrolledPastHero &&
          !inContactFooter &&
          !showcaseOpen &&
          !abilityCardOpen &&
          !connectModalOpen &&
          !activeCertificateId &&
          !showPreloader && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.2 }}
              onClick={handleNavigateHome}
              aria-label="Back to top"
              className="fixed right-5 sm:right-8 bottom-6 z-30 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#171515] text-[#F5F2EE] dark:bg-[#ECE7E3] dark:text-[#151314] shadow-[0_10px_26px_-6px_rgba(0,0,0,0.36)] flex items-center justify-center transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171515] dark:focus-visible:ring-[#ECE7E3] focus-visible:ring-offset-2"
            >
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          )}
      </AnimatePresence>

      {/* 3D Interactive Developer Identity / Ability Card Modal */}
      <AbilityCardModal
        isOpen={abilityCardOpen}
        onClose={() => setAbilityCardOpen(false)}
        portraitUrl={customPortraitUrl || HERO_CONTENT.portraitUrl}
      />

      {/* Simple & Elegant Let's Connect Modal */}
      <ConnectModal
        isOpen={connectModalOpen}
        onClose={() => setConnectModalOpen(false)}
      />

      {/* Certificate Preview Popup Modal */}
      <CertificateModal
        certificateId={activeCertificateId}
        onClose={() => setActiveCertificateId(null)}
      />

      {/* Quiet toast for sections still to be built */}
      <AnimatePresence>
        {feedback && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-16 left-1/2 -translate-x-1/2 z-[60] px-4 py-2 rounded-full text-[12px] font-medium tracking-[-0.01em] bg-[#171515]/92 text-[#F5F2EE] dark:bg-[#ECE7E3]/94 dark:text-[#151314] shadow-lg backdrop-blur-md whitespace-nowrap max-w-[90vw] truncate pointer-events-none"
          >
            {feedback}
          </motion.div>
        )}
      </AnimatePresence>

      {showPreloader && (
        <IntroPreloader
          onRevealStart={handleRevealStart}
          onComplete={handlePreloaderComplete}
        />
      )}
    </>
  );
}
