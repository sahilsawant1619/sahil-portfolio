import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowUpRight, RotateCw, X } from 'lucide-react';
import { HERO_CONTENT } from '../data/heroContent';

interface AbilityCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  portraitUrl?: string;
}

const IDENTITY_TOP_ROWS = [
  { label: 'Role', value: 'Full-Stack Development' },
  { label: 'Focus', value: 'AI-powered Applications' },
] as const;

const IDENTITY_BOTTOM_ROWS = [
  { label: 'Currently Exploring', value: 'AI Engineering' },
] as const;

const SPARKLE_BURST_POINTS = Array.from({ length: 26 }, (_, i) => ({
  id: i,
  x: 8 + ((i * 37) % 86),
  y: 8 + ((i * 53) % 86),
  size: i % 3 === 0 ? 5 : i % 2 === 0 ? 3.5 : 2.5,
  delay: ((100 - (8 + ((i * 53) % 86))) * 0.0042) + ((8 + ((i * 37) % 86)) * 0.0042),
}));

/** Ornate baroque corner filigree + dark garnet jewel SVG */
const BaroqueCorner: React.FC<{
  position: 'tl' | 'tr' | 'bl' | 'br';
  size?: number;
}> = ({ position, size = 46 }) => {
  const flipX = position === 'tr' || position === 'br' ? -1 : 1;
  const flipY = position === 'bl' || position === 'br' ? -1 : 1;
  const posClass =
    position === 'tl'
      ? 'top-[2px] left-[2px]'
      : position === 'tr'
        ? 'top-[2px] right-[2px]'
        : position === 'bl'
          ? 'bottom-[2px] left-[2px]'
          : 'bottom-[2px] right-[2px]';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 56 56"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute z-20 ${posClass}`}
      style={{ transform: `scale(${flipX}, ${flipY})` }}
    >
      <defs>
        <linearGradient id={`goldFiligree-${position}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF5C8" />
          <stop offset="45%" stopColor="#D8A74A" />
          <stop offset="100%" stopColor="#865B16" />
        </linearGradient>
        <radialGradient id={`garnetGem-${position}`} cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#9C3240" />
          <stop offset="55%" stopColor="#4A1118" />
          <stop offset="100%" stopColor="#1B0508" />
        </radialGradient>
      </defs>
      {/* Outer sculpted L-scroll */}
      <path
        d="M5 50 C5 34 6 20 12 12 C20 6 34 5 50 5"
        stroke={`url(#goldFiligree-${position})`}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Inner baroque curl flourishes */}
      <path
        d="M11 40 C11 26 16 17 24 14 C31 11 39 11 44 10"
        stroke={`url(#goldFiligree-${position})`}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M17 30 C16 22 22 17 30 17 C24 20 21 24 21 31"
        stroke={`url(#goldFiligree-${position})`}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M6 25 C12 24 15 20 15 14 C19 15 24 12 25 6"
        stroke="#FBE7A3"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.85"
      />
      {/* Faceted garnet corner cabochon */}
      <circle
        cx="13.5"
        cy="13.5"
        r="4.2"
        fill={`url(#garnetGem-${position})`}
        stroke="#F6DC8C"
        strokeWidth="1.15"
      />
      <circle cx="12.2" cy="12.2" r="1.1" fill="#FFD9DE" opacity="0.72" />
      {/* Tiny gold accent bead */}
      <circle cx="24" cy="10.5" r="1.4" fill="#FBE59B" />
      <circle cx="10.5" cy="24" r="1.4" fill="#FBE59B" />
    </svg>
  );
};

/** Centered horizontal baroque gold divider between top and bottom identity pairs */
const OrnateDivider: React.FC = () => (
  <div aria-hidden="true" className="my-2 flex items-center justify-center gap-2 px-2">
    <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#B98E3F]/75 to-[#C99B44]" />
    <svg width="42" height="12" viewBox="0 0 42 12" fill="none">
      <path
        d="M2 6 C8 6 11 2 15 6 C11 10 8 6 2 6 Z M40 6 C34 6 31 2 27 6 C31 10 34 6 40 6 Z"
        fill="#C6973F"
        opacity="0.85"
      />
      <polygon points="21,1.2 25.5,6 21,10.8 16.5,6" fill="#D4A64E" stroke="#7A5418" strokeWidth="0.75" />
      <circle cx="21" cy="6" r="1.5" fill="#FFF2BF" />
    </svg>
    <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#B98E3F]/75 to-[#C99B44]" />
  </div>
);

/** Lightweight 60fps HTML5 canvas golden bokeh ember particle field */
const GoldenEmberCanvas: React.FC<{ active: boolean }> = ({ active }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const isSmallScreen = width < 640;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const particleCount = isSmallScreen ? 24 : 44;
    const particles = Array.from({ length: particleCount }, (_, i) => {
      const kind = i % 5 === 0 ? 'bokeh' : i % 3 === 0 ? 'ember' : 'spark';
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * (kind === 'bokeh' ? 0.14 : 0.28),
        vy: -(0.12 + Math.random() * (kind === 'bokeh' ? 0.2 : 0.45)),
        r:
          kind === 'bokeh'
            ? 3.8 + Math.random() * 5.2
            : kind === 'ember'
              ? 1.8 + Math.random() * 2.1
              : 0.9 + Math.random() * 1.1,
        baseAlpha: kind === 'bokeh' ? 0.28 + Math.random() * 0.3 : 0.4 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
        speed: 0.015 + Math.random() * 0.025,
        hue: i % 4 === 0 ? '#E88A30' : i % 2 === 0 ? '#F7C96B' : '#FFF1BA',
        kind,
      };
    });

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += p.speed;

        if (p.y < -20) {
          p.y = height + 20;
          p.x = Math.random() * width;
        }
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;

        const pulse = 0.55 + 0.45 * Math.sin(p.phase);
        const alpha = p.baseAlpha * pulse;

        if (p.kind === 'bokeh') {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2.2);
          grad.addColorStop(0, `rgba(248, 186, 78, ${alpha})`);
          grad.addColorStop(0.5, `rgba(220, 128, 36, ${alpha * 0.45})`);
          grad.addColorStop(1, 'rgba(220, 128, 36, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 2.2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.hue;
          if (!isSmallScreen) {
            ctx.shadowColor = '#F5B84A';
            ctx.shadowBlur = p.kind === 'ember' ? 8 : 4;
          }
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10"
    />
  );
};

export const AbilityCardModal: React.FC<AbilityCardModalProps> = ({
  isOpen,
  onClose,
  portraitUrl,
}) => {
  const prefersReducedMotion = useReducedMotion();

  // Stage phases matching the video: 'loading' -> 'entering' -> 'revealing' -> 'ready'
  const [stage, setStage] = useState<'loading' | 'entering' | 'revealing' | 'ready'>('loading');
  const [loadPercent, setLoadPercent] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [glare, setGlare] = useState({ x: 50, y: 40, active: false });
  const [imgError, setImgError] = useState(false);

  const isDraggingRef = useRef(false);
  const dragMovedRef = useRef(false);
  const startPosRef = useRef({ x: 0, y: 0 });
  const baseRotateRef = useRef({ x: 0, y: 0 });
  const flipTurnsRef = useRef(0);

  // Exact springCardTilt physics token from FEATURES_AND_ANIMATIONS.md
  const rotXRaw = useMotionValue(0);
  const rotYRaw = useMotionValue(0);
  const rotX = useSpring(rotXRaw, { stiffness: 180, damping: 20, mass: 0.6 });
  const rotY = useSpring(rotYRaw, { stiffness: 180, damping: 20, mass: 0.6 });

  const sheenOpacity = useTransform(rotY, [-180, -90, 0, 90, 180], [0.22, 0.56, 0.24, 0.56, 0.22]);

  useEffect(() => {
    setImgError(false);
  }, [portraitUrl]);

  // Body & HTML scroll lock & Escape handler while open
  useEffect(() => {
    if (!isOpen) return;
    const prevBodyOverflow = document.body.style.overflowY;
    const prevHtmlOverflow = document.documentElement.style.overflowY;
    document.body.style.overflowY = 'hidden';
    document.documentElement.style.overflowY = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflowY = prevBodyOverflow;
      document.documentElement.style.overflowY = prevHtmlOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  // Orchestrate the exact video entrance sequence whenever modal opens
  useEffect(() => {
    if (!isOpen) {
      setStage('loading');
      setLoadPercent(0);
      setIsFlipped(false);
      flipTurnsRef.current = 0;
      rotXRaw.jump(0);
      rotYRaw.jump(0);
      return;
    }

    if (prefersReducedMotion) {
      setLoadPercent(100);
      setStage('ready');
      rotXRaw.jump(0);
      rotYRaw.jump(0);
      return;
    }

    setStage('loading');
    setLoadPercent(0);
    setIsFlipped(false);
    flipTurnsRef.current = 0;

    let rafId = 0;
    const timers: number[] = [];
    const loadDuration = 950;
    const startTime = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / loadDuration);
      // Smooth non-linear easing matching video counter acceleration
      const eased = t < 0.7 ? t * 1.15 : 0.805 + (t - 0.7) * 0.65;
      const pct = Math.min(100, Math.round(eased * 100));
      setLoadPercent(pct);

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setLoadPercent(100);
        // Step 2: Silhouette spins in smoothly
        timers.push(
          window.setTimeout(() => {
            rotYRaw.jump(-52);
            rotXRaw.jump(6);
            setStage('entering');
            window.requestAnimationFrame(() => {
              rotYRaw.set(0);
              rotXRaw.set(0);
            });
          }, 180)
        );
        // Step 3: Diagonal golden sparkle wipe dissolves dark veil -> gold card
        timers.push(
          window.setTimeout(() => {
            setStage('revealing');
          }, 560)
        );
        // Step 4: Interactive collector card ready
        timers.push(
          window.setTimeout(() => {
            setStage('ready');
          }, 1520)
        );
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [isOpen, prefersReducedMotion, rotXRaw, rotYRaw]);

  const toggleFlip = useCallback(() => {
    if (stage !== 'ready') return;
    setIsFlipped((prev) => {
      const next = !prev;
      const baseTurns = flipTurnsRef.current;
      const targetAngle = baseTurns * 360 + (next ? 180 : 0);
      rotYRaw.set(targetAngle);
      rotXRaw.set(0);
      return next;
    });
  }, [rotXRaw, rotYRaw, stage]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (stage !== 'ready') return;
    isDraggingRef.current = true;
    dragMovedRef.current = false;
    setIsDragging(true);
    startPosRef.current = { x: e.clientX, y: e.clientY };
    baseRotateRef.current = { x: rotXRaw.get(), y: rotYRaw.get() };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (stage !== 'ready') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const py = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setGlare({ x: px, y: py, active: true });

    if (isDraggingRef.current) {
      const dx = e.clientX - startPosRef.current.x;
      const dy = e.clientY - startPosRef.current.y;
      if (Math.hypot(dx, dy) > 4) dragMovedRef.current = true;
      rotYRaw.set(baseRotateRef.current.y + dx * 0.58);
      rotXRaw.set(Math.max(-28, Math.min(28, baseRotateRef.current.x - dy * 0.36)));
      return;
    }

    if (prefersReducedMotion) return;

    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    const restingY = flipTurnsRef.current * 360 + (isFlipped ? 180 : 0);
    // Max tilt ~17deg for crisp metallic depth without text distortion
    rotYRaw.set(restingY + normX * 32);
    rotXRaw.set(-normY * 26);
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);

    const currentY = rotYRaw.get();
    const nearestHalfTurn = Math.round(currentY / 180);
    const snappedAngle = nearestHalfTurn * 180;
    const nextFlipped = Math.abs(nearestHalfTurn % 2) === 1;

    flipTurnsRef.current = Math.floor(nearestHalfTurn / 2);
    setIsFlipped(nextFlipped);
    rotYRaw.set(snappedAngle);
    rotXRaw.set(0);
  };

  const handlePointerLeave = () => {
    setGlare((g) => ({ ...g, active: false }));
    if (!isDraggingRef.current && stage === 'ready') {
      const restingY = flipTurnsRef.current * 360 + (isFlipped ? 180 : 0);
      rotYRaw.set(restingY);
      rotXRaw.set(0);
    }
  };

  const activePortrait = portraitUrl || HERO_CONTENT.portraitUrl;
  const showPhoto = Boolean(activePortrait) && !imgError;
  const showCard = stage !== 'loading';
  const cardRevealed = stage === 'revealing' || stage === 'ready';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Sahil Sawant Ability Card"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#080605] text-[#F5F2EC] px-5 py-5 sm:px-9 sm:py-7 overflow-hidden select-none"
        >
          {/* Warm obsidian-amber ambient collector stage glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                stage === 'loading'
                  ? 'radial-gradient(ellipse 68% 58% at 50% 50%, rgba(78, 56, 36, 0.34) 0%, rgba(28, 20, 14, 0.16) 44%, #080605 78%)'
                  : 'radial-gradient(ellipse 56% 58% at 50% 50%, rgba(214, 152, 54, 0.24) 0%, rgba(126, 76, 22, 0.1) 40%, #080605 74%)',
              transition: 'background 0.8s ease',
            }}
          />

          {/* Floating golden bokeh & spark canvas (active once card materializes) */}
          {showCard && !prefersReducedMotion && <GoldenEmberCanvas active={showCard} />}

          {/* Top Bar: Top-Left Identity Label + Top-Right Close Pill */}
          <header className="relative z-30 flex items-start justify-between">
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: showCard ? 1 : 0, y: showCard ? 0 : -6 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#DFCCA5]">
                SAHIL SAWANT
              </p>
              <p
                className="text-[13px] italic text-[#9A8E7B] mt-0.5"
                style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
              >
                Ability card
              </p>
            </motion.div>

            <div className="flex items-center gap-2.5">
              {stage === 'ready' && (
                <button
                  type="button"
                  onClick={toggleFlip}
                  aria-label="Flip ability card"
                  className="inline-flex sm:hidden items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#1A1714]/88 border border-white/[0.15] text-[12px] font-medium text-[#E9DFCE] hover:bg-[#26211D] transition-colors cursor-pointer"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>Flip</span>
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close ability card"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#191614]/88 border border-white/[0.16] text-[12px] font-medium text-[#F5F2EC] hover:bg-[#27221E] hover:border-white/[0.26] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7C26E]"
              >
                <X className="w-3.5 h-3.5" />
                <span>Close</span>
              </button>
            </div>
          </header>

          {/* Center Stage: Loading Sequence -> 3D Ornate Collector Card */}
          <div className="relative z-20 flex-1 flex items-center justify-center min-h-0">
            {/* Phase 1: Centered "SAHIL SAWANT / LOADING THE CARD 00% -> 100%" matching video 00:00-00:04 */}
            <AnimatePresence>
              {stage === 'loading' && (
                <motion.div
                  key="ability-loader"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center text-center"
                >
                  <p className="text-[13px] sm:text-[14px] font-semibold tracking-[0.28em] uppercase text-[#ECE5D5]">
                    SAHIL SAWANT
                  </p>
                  <div className="mt-6 w-[210px] sm:w-[236px]">
                    <div className="flex items-center justify-between text-[9.5px] font-mono tracking-[0.2em] uppercase">
                      <span className="text-[#9E907C]">LOADING THE CARD</span>
                      <span className="tabular-nums font-medium text-[#DAB469]">
                        {loadPercent}%
                      </span>
                    </div>
                    <div className="mt-2 h-[1.5px] w-full bg-white/[0.1] overflow-hidden rounded-full">
                      <div
                        className="h-full rounded-full transition-[width] duration-75"
                        style={{
                          width: `${loadPercent}%`,
                          background:
                            'linear-gradient(90deg, #9A6F26 0%, #E7C36E 65%, #FFF1BA 100%)',
                        }}
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Phase 2-4: 3D Collector Card with Silhouette Entry + Diagonal Sparkle Dissolve */}
            {showCard && (
              <div
                className="relative flex items-center justify-center"
                style={{ perspective: '1350px' }}
              >
                {/* Soft golden halo behind card */}
                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: cardRevealed ? 1 : 0.25, scale: cardRevealed ? 1 : 0.92 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute w-[360px] sm:w-[440px] h-[520px] sm:h-[600px] rounded-full blur-[68px]"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(235, 184, 78, 0.28) 0%, rgba(164, 102, 28, 0.08) 55%, transparent 75%)',
                  }}
                />

                <motion.div
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerLeave={handlePointerLeave}
                  onDoubleClick={toggleFlip}
                  initial={{ opacity: 0, scale: 0.91 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    rotateX: rotX,
                    rotateY: rotY,
                    transformStyle: 'preserve-3d',
                    touchAction: 'none',
                  }}
                  className={`relative w-[312px] sm:w-[366px] md:w-[384px] h-[468px] sm:h-[538px] md:h-[562px] max-h-[75dvh] ${
                    isDragging ? 'cursor-grabbing' : 'cursor-grab'
                  }`}
                >
                  {/* Dark Velvet Silhouette Layer (visible during entering -> swept away diagonally during revealing!) */}
                  {stage !== 'ready' && !prefersReducedMotion && (
                    <motion.div
                      aria-hidden="true"
                      initial={{
                        clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
                      }}
                      animate={{
                        clipPath:
                          stage === 'revealing'
                            ? 'polygon(100% 0%, 100% 0%, 100% 0%, 100% 0%)'
                            : 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
                      }}
                      transition={{ duration: 0.92, ease: [0.38, 0, 0.2, 1] }}
                      className="pointer-events-none absolute inset-0 z-40 rounded-[20px] bg-[#060504] border border-[#D8A84C]/25 shadow-[0_28px_70px_rgba(0,0,0,0.9)]"
                      style={{ backfaceVisibility: 'hidden' }}
                    />
                  )}

                  {/* Diagonal Golden Sparkle Burst & Gleam Wave during Reveal (video 00:07) */}
                  {stage === 'revealing' && !prefersReducedMotion && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-50 overflow-hidden rounded-[20px]"
                    >
                      <motion.div
                        initial={{ x: '-120%', y: '120%', opacity: 0.95 }}
                        animate={{ x: '120%', y: '-120%', opacity: 0 }}
                        transition={{ duration: 0.95, ease: [0.38, 0, 0.2, 1] }}
                        className="absolute -inset-24 rotate-[-38deg]"
                        style={{
                          background:
                            'linear-gradient(180deg, transparent 40%, rgba(255, 224, 130, 0.45) 48%, rgba(255, 248, 214, 0.95) 50%, rgba(242, 178, 66, 0.4) 53%, transparent 62%)',
                        }}
                      />
                      {SPARKLE_BURST_POINTS.map((sp) => (
                        <motion.span
                          key={sp.id}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{
                            opacity: [0, 1, 1, 0],
                            scale: [0.2, 1.45, 0.9, 0],
                            y: [0, -10],
                          }}
                          transition={{
                            duration: 0.55,
                            delay: sp.delay,
                            ease: 'easeOut',
                          }}
                          className="absolute rounded-full bg-[#FFF4C2]"
                          style={{
                            left: `${sp.x}%`,
                            top: `${sp.y}%`,
                            width: sp.size,
                            height: sp.size,
                            boxShadow: '0 0 10px 2px rgba(255, 214, 110, 0.95)',
                          }}
                        />
                      ))}
                    </div>
                  )}

                  {/* Solid Metallic Gold Mid-Rim for Realistic 3D Thickness when Rotating */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[20px]"
                    style={{
                      transform: 'translateZ(-2px)',
                      background:
                        'linear-gradient(135deg, #B98932 0%, #F5DA8D 50%, #7C5515 100%)',
                    }}
                  />

                  {/* ==================== FRONT FACE ==================== */}
                  <div
                    style={{
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                      background:
                        'linear-gradient(138deg, #FCE8A6 0%, #C69538 22%, #FFF3C4 46%, #986B1D 70%, #E7C065 88%, #FDF0BC 100%)',
                      boxShadow:
                        '0 30px 80px rgba(0, 0, 0, 0.84), 0 0 42px rgba(226, 174, 72, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.72), inset 0 -1px 0 rgba(102, 66, 12, 0.65)',
                    }}
                    className="absolute inset-0 rounded-[20px] p-[8px] sm:p-[9px]"
                  >
                    {/* Dusty Rose-Mauve Textured Foil Plate matching screenshot */}
                    <div
                      className="relative h-full w-full rounded-[13px] px-3 py-2.5 sm:px-3.5 sm:py-3 flex flex-col justify-between overflow-hidden border border-[#F5DE94]/70"
                      style={{
                        background:
                          'linear-gradient(175deg, #9D7E80 0%, #836569 44%, #6D5256 100%)',
                        boxShadow: 'inset 0 0 24px rgba(32, 16, 20, 0.35)',
                      }}
                    >
                      {/* Fine antique diagonal metallic foil texture */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-[0.14]"
                        style={{
                          backgroundImage:
                            'repeating-linear-gradient(135deg, rgba(255,244,210,0.45) 0px, rgba(255,244,210,0.45) 1px, transparent 1px, transparent 5px)',
                        }}
                      />

                      {/* Ornate Baroque Gold Corners + Faceted Garnet Jewels */}
                      <BaroqueCorner position="tl" size={44} />
                      <BaroqueCorner position="tr" size={44} />
                      <BaroqueCorner position="bl" size={44} />
                      <BaroqueCorner position="br" size={44} />

                      {/* Dynamic Prism Holographic Glare Layer */}
                      <motion.div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-30"
                        style={{
                          mixBlendMode: 'color-dodge',
                          opacity: glare.active ? 0.5 : sheenOpacity,
                          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255, 252, 232, 0.52) 0%, rgba(168, 236, 255, 0.22) 24%, rgba(255, 174, 224, 0.2) 44%, rgba(255, 224, 130, 0.14) 60%, transparent 76%)`,
                        }}
                      />

                      {/* 1. Top Ornate Cream Nameplate Banner */}
                      <div className="relative z-10 mx-2.5 sm:mx-3">
                        <div
                          className="rounded-full p-[2px] shadow-[0_3px_10px_rgba(0,0,0,0.28)]"
                          style={{
                            background:
                              'linear-gradient(180deg, #FDF0BC 0%, #B4832E 52%, #EBD083 100%)',
                          }}
                        >
                          <div
                            className="rounded-full py-1 sm:py-1.5 px-4 text-center"
                            style={{
                              background:
                                'linear-gradient(180deg, #FBF5E6 0%, #EFE1C2 100%)',
                              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.85)',
                            }}
                          >
                            <h2 className="text-[18px] sm:text-[21px] font-bold tracking-[-0.025em] leading-tight text-[#231B14]">
                              Sahil Sawant
                            </h2>
                          </div>
                        </div>
                      </div>

                      {/* 2. Ornate Gold-Framed Portrait Window */}
                      <div
                        className="relative z-10 mx-1.5 sm:mx-2 my-1.5 sm:my-2 flex-1 min-h-[146px] max-h-[196px] sm:max-h-[214px] rounded-[6px] p-[3px] shadow-[0_6px_16px_rgba(0,0,0,0.34)]"
                        style={{
                          background:
                            'linear-gradient(135deg, #FCE7A2 0%, #9E7022 45%, #F6DC8C 100%)',
                        }}
                      >
                        <div
                          className="relative h-full w-full rounded-[3.5px] overflow-hidden flex items-start justify-center"
                          style={{
                            background:
                              'radial-gradient(circle at 68% 24%, rgba(236, 174, 88, 0.36) 0%, rgba(92, 68, 52, 0.46) 36%, #1D1816 78%)',
                          }}
                        >
                          {/* Soft ambient bokeh circles inside portrait backdrop */}
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute top-4 right-7 w-12 h-12 rounded-full bg-[#F7C77A]/24 blur-md"
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute top-12 left-6 w-8 h-8 rounded-full bg-[#E8C89E]/16 blur-sm"
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute bottom-10 right-5 w-7 h-7 rounded-full bg-[#F2D3A0]/20 blur-[3px]"
                          />
                          {showPhoto ? (
                            <img
                              src={activePortrait}
                              alt="Sahil Sawant portrait"
                              referrerPolicy="no-referrer"
                              onError={() => setImgError(true)}
                              draggable={false}
                              className="relative z-10 mt-2 h-[156%] w-auto max-w-none object-contain object-top select-none pointer-events-none drop-shadow-[0_10px_22px_rgba(0,0,0,0.5)]"
                            />
                          ) : (
                            /* Warm golden-lit studio editorial silhouette matching collector card aesthetic */
                            <div
                              className="relative h-full w-full flex items-end justify-center overflow-hidden"
                              style={{
                                background:
                                  'radial-gradient(circle at 68% 24%, rgba(236, 174, 88, 0.34) 0%, rgba(92, 68, 52, 0.45) 36%, #1D1816 78%)',
                              }}
                            >
                              {/* Soft ambient bokeh circles inside portrait backdrop */}
                              <span
                                aria-hidden="true"
                                className="absolute top-4 right-7 w-12 h-12 rounded-full bg-[#F7C77A]/22 blur-md"
                              />
                              <span
                                aria-hidden="true"
                                className="absolute top-12 left-6 w-8 h-8 rounded-full bg-[#E8C89E]/14 blur-sm"
                              />
                              <span
                                aria-hidden="true"
                                className="absolute bottom-14 right-5 w-7 h-7 rounded-full bg-[#F2D3A0]/18 blur-[3px]"
                              />

                              <svg
                                viewBox="0 0 260 210"
                                className="h-[92%] w-auto relative z-10"
                                fill="none"
                                aria-label="Portrait placeholder"
                              >
                                <defs>
                                  <linearGradient id="cardBlazer" x1="15%" y1="15%" x2="85%" y2="95%">
                                    <stop offset="0%" stopColor="#6E2D38" />
                                    <stop offset="55%" stopColor="#4B1D26" />
                                    <stop offset="100%" stopColor="#2B0F15" />
                                  </linearGradient>
                                  <linearGradient id="cardSkin" x1="30%" y1="10%" x2="75%" y2="95%">
                                    <stop offset="0%" stopColor="#DFC0AC" />
                                    <stop offset="60%" stopColor="#BC957F" />
                                    <stop offset="100%" stopColor="#8E6954" />
                                  </linearGradient>
                                  <radialGradient id="cardHair" cx="45%" cy="35%" r="65%">
                                    <stop offset="0%" stopColor="#352D2B" />
                                    <stop offset="100%" stopColor="#161211" />
                                  </radialGradient>
                                </defs>
                                {/* Hair Crown */}
                                <path
                                  d="M96 76 C86 52 98 26 128 20 C156 15 178 36 174 68 C172 82 164 94 156 100 L106 98 Z"
                                  fill="url(#cardHair)"
                                />
                                {/* Neck */}
                                <path d="M116 106 L113 136 L151 136 L146 106 Z" fill="#A6806B" />
                                {/* Head Form */}
                                <path
                                  d="M104 64 C104 42 115 32 132 32 C149 32 160 44 160 66 C160 88 150 112 133 116 C117 118 104 92 104 64 Z"
                                  fill="url(#cardSkin)"
                                />
                                {/* Textured Fringe */}
                                <path
                                  d="M96 68 C94 44 110 24 134 22 C156 20 172 36 172 58 C164 48 154 46 142 48 C128 50 114 48 102 64 Z"
                                  fill="url(#cardHair)"
                                />
                                {/* Crisp Dress Shirt & Tie */}
                                <path d="M108 130 L132 126 L156 130 L152 192 L132 210 L112 192 Z" fill="#F4F1EC" />
                                <path d="M126 144 L138 144 L142 206 L122 206 Z" fill="#2A262B" />
                                <path d="M112 126 L129 150 L116 156 L108 134 Z" fill="#FAF8F5" />
                                <path d="M152 126 L135 150 L148 156 L156 134 Z" fill="#EFECE7" />
                                {/* Tailored Burgundy Jacket matching collector tone */}
                                <path
                                  d="M108 128 L60 152 C44 160 36 178 32 210 L232 210 C228 178 220 160 202 152 L156 128 L146 164 L132 208 L118 164 Z"
                                  fill="url(#cardBlazer)"
                                />
                                {/* Lapels */}
                                <path d="M108 128 L88 164 L100 172 L126 208 L132 204 L118 162 Z" fill="#5D242E" />
                                <path d="M156 128 L176 164 L164 172 L138 208 L132 204 L146 162 Z" fill="#5D242E" />
                              </svg>

                              <span className="absolute bottom-2 right-2.5 z-20 px-2 py-0.5 rounded-full bg-black/55 border border-[#F5DE94]/30 text-[8.5px] font-mono tracking-[0.08em] text-[#EADBC0]">
                                Portrait placeholder
                              </span>
                            </div>
                          )}

                          {/* Subtle Iridescent Foil Sunbeam Overlay inside Portrait Frame */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0"
                            style={{
                              mixBlendMode: 'screen',
                              opacity: glare.active ? 0.42 : 0.24,
                              background: `linear-gradient(${105 + (glare.x - 50) * 0.6}deg, rgba(255,212,126,0.34) 0%, rgba(132,232,255,0.22) 38%, rgba(255,152,212,0.24) 68%, transparent 100%)`,
                            }}
                          />
                        </div>
                      </div>

                      {/* 3. Slim Antique Cream Sub-Ribbon (matches screenshot ribbon beneath portrait) */}
                      <div className="relative z-10 mx-7 sm:mx-9 mb-1.5">
                        <div
                          className="rounded-full p-[1.5px] shadow-sm"
                          style={{
                            background:
                              'linear-gradient(180deg, #F8E5A6 0%, #AC7C28 60%, #EAD080 100%)',
                          }}
                        >
                          <div
                            className="rounded-full py-[2.5px] px-3 text-center"
                            style={{
                              background:
                                'linear-gradient(180deg, #FAF3E2 0%, #EBDAB4 100%)',
                            }}
                          >
                            <span className="block text-[8.5px] sm:text-[9px] font-bold tracking-[0.2em] uppercase text-[#5E4419]">
                              Developer Identity
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* 4. Ornate Antique Parchment Identity Panel (No numeric ratings — strictly verified fields) */}
                      <div
                        className="relative z-10 mx-1 sm:mx-1.5 rounded-[11px] p-[2.5px] shadow-[0_6px_16px_rgba(0,0,0,0.3)]"
                        style={{
                          background:
                            'linear-gradient(135deg, #FCE8A6 0%, #9E7022 48%, #F6DC8C 100%)',
                        }}
                      >
                        <div
                          className="relative rounded-[9px] px-3.5 py-2.5 sm:px-4 sm:py-3 text-[#221A12] overflow-hidden"
                          style={{
                            background:
                              'linear-gradient(180deg, #F6ECD7 0%, #EBDCC0 55%, #E4D2AF 100%)',
                            boxShadow: 'inset 0 0 18px rgba(138, 100, 42, 0.16)',
                          }}
                        >
                          {/* Subtle parchment inner hairline border */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-[3px] rounded-[7px] border border-[#B98D3E]/45"
                          />

                          {/* Top 2 Identity Rows */}
                          <div className="relative z-10 space-y-1.5">
                            {IDENTITY_TOP_ROWS.map((row) => (
                              <div
                                key={row.label}
                                className="flex items-baseline gap-2 text-[11.5px] sm:text-[12.5px]"
                              >
                                <span className="font-semibold text-[#3C2D1B] shrink-0">
                                  {row.label}
                                </span>
                                <span
                                  aria-hidden="true"
                                  className="flex-1 border-b border-dotted border-[#8E6F3C]/45 mb-[3px]"
                                />
                                <span className="font-bold text-[#1A130C] text-right leading-tight">
                                  {row.value}
                                </span>
                              </div>
                            ))}
                          </div>

                          {/* Centered Ornate Gold Filigree Divider matching reference screenshot */}
                          <OrnateDivider />

                          {/* Bottom 2 Identity Rows */}
                          <div className="relative z-10 space-y-1.5">
                            {IDENTITY_BOTTOM_ROWS.map((row) => (
                              <div
                                key={row.label}
                                className="flex items-baseline gap-2 text-[11px] sm:text-[12px]"
                              >
                                <span className="font-semibold text-[#3C2D1B] shrink-0">
                                  {row.label}
                                </span>
                                <span
                                  aria-hidden="true"
                                  className="flex-1 border-b border-dotted border-[#8E6F3C]/45 mb-[3px]"
                                />
                                <span className="font-bold text-[#1A130C] text-right leading-tight">
                                  {row.value}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* 5. Bottom Ornate Cream Metadata Pill Strip */}
                      <div className="relative z-10 mt-1.5 sm:mt-2 mx-1.5 sm:mx-2">
                        <div
                          className="rounded-full p-[1.5px] shadow-[0_3px_10px_rgba(0,0,0,0.24)]"
                          style={{
                            background:
                              'linear-gradient(180deg, #FAE8AC 0%, #AA7A26 55%, #EAD080 100%)',
                          }}
                        >
                          <div
                            className="rounded-full py-1 px-3 sm:px-3.5 flex items-center justify-between gap-1 text-[8.5px] sm:text-[9.5px] text-[#352613] whitespace-nowrap"
                            style={{
                              background:
                                'linear-gradient(180deg, #F8F0DC 0%, #E7D6B2 100%)',
                            }}
                          >
                            <span>
                              <span className="opacity-65 mr-1">from</span>
                              <strong className="font-bold text-[#1D150D]">
                                Kolhapur, India
                              </strong>
                            </span>
                            <span>
                              <span className="opacity-65 mr-1">works</span>
                              <strong className="font-bold text-[#1D150D]">Remote</strong>
                            </span>
                            <span>
                              <span className="opacity-65 mr-1">edition</span>
                              <strong className="font-bold text-[#1D150D]">2026</strong>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* ==================== BACK FACE ==================== */}
                  <div
                    style={{
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                      background:
                        'linear-gradient(138deg, #FCE8A6 0%, #C69538 22%, #FFF3C4 46%, #986B1D 70%, #E7C065 88%, #FDF0BC 100%)',
                      boxShadow:
                        '0 30px 80px rgba(0, 0, 0, 0.84), 0 0 42px rgba(226, 174, 72, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.72)',
                    }}
                    className="absolute inset-0 rounded-[20px] p-[8px] sm:p-[9px]"
                  >
                    <div
                      className="relative h-full w-full rounded-[13px] px-6 py-6 sm:px-7 sm:py-7 flex flex-col items-center justify-between text-center overflow-hidden border border-[#F5DE94]/70"
                      style={{
                        background:
                          'radial-gradient(circle at 50% 35%, #553B41 0%, #342226 52%, #1E1316 100%)',
                      }}
                    >
                      {/* Ornate Baroque Gold Corners */}
                      <BaroqueCorner position="tl" size={46} />
                      <BaroqueCorner position="tr" size={46} />
                      <BaroqueCorner position="bl" size={46} />
                      <BaroqueCorner position="br" size={46} />

                      {/* Subtle geometric gold back filigree frame */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-[14px] rounded-[9px] border border-[#E5C068]/25"
                      />

                      {/* Dynamic Prism Glare on Back Face */}
                      <motion.div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-10"
                        style={{
                          mixBlendMode: 'color-dodge',
                          opacity: glare.active ? 0.34 : 0.16,
                          background: `radial-gradient(circle at ${100 - glare.x}% ${glare.y}%, rgba(255, 240, 195, 0.48) 0%, rgba(210, 155, 70, 0.16) 45%, transparent 74%)`,
                        }}
                      />

                      {/* Top Embossed SS Monogram Medallion */}
                      <div className="relative z-20 mt-2 flex flex-col items-center">
                        <div
                          className="w-16 h-16 rounded-full p-[2.5px] shadow-[0_8px_22px_rgba(0,0,0,0.45)]"
                          style={{
                            background:
                              'linear-gradient(135deg, #FFF2BD 0%, #BA8A30 50%, #F5DC8E 100%)',
                          }}
                        >
                          <div
                            className="h-full w-full rounded-full flex items-center justify-center border border-[#F6DF96]/40"
                            style={{
                              background:
                                'radial-gradient(circle, #66474E 0%, #2B1B1F 100%)',
                            }}
                          >
                            <span className="text-[18px] font-bold tracking-[0.12em] text-[#F9E4A0]">
                              SS
                            </span>
                          </div>
                        </div>
                        <span className="mt-3 text-[10px] font-semibold tracking-[0.22em] uppercase text-[#DEC17A]">
                          Sahil Sawant · Full-Stack &amp; AI
                        </span>
                      </div>

                      {/* Center Verified Motto & Links */}
                      <div className="relative z-20 my-auto px-1 space-y-5">
                        <OrnateDivider />
                        <p className="text-[13.5px] sm:text-[14.5px] leading-[1.7] text-[#F5EBD7] font-medium">
                          &ldquo;I build practical full-stack products and explore AI-powered
                          solutions through continuous learning, experimentation, and hands-on
                          development.&rdquo;
                        </p>
                        <OrnateDivider />

                        <div className="flex items-center justify-center gap-3 pt-1">
                          <a
                            href={HERO_CONTENT.socials.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            onPointerDown={(e) => e.stopPropagation()}
                            onDoubleClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#E7C26B]/55 bg-[#FAF2DE]/10 hover:bg-[#FAF2DE]/20 text-[12px] font-medium text-[#FCE8A8] transition-colors whitespace-nowrap"
                          >
                            <span>GitHub</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                          <a
                            href={HERO_CONTENT.socials.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            onPointerDown={(e) => e.stopPropagation()}
                            onDoubleClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#E7C26B]/55 bg-[#FAF2DE]/10 hover:bg-[#FAF2DE]/20 text-[12px] font-medium text-[#FCE8A8] transition-colors whitespace-nowrap"
                          >
                            <span>LinkedIn</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>

                      {/* Bottom Back Metadata Footer */}
                      <div className="relative z-20 w-full pt-3 border-t border-[#E5C068]/25 flex items-center justify-between text-[9.5px] font-mono tracking-[0.14em] uppercase text-[#D6BA7A]">
                        <span>Kolhapur, India</span>
                        <span>Remote</span>
                        <span>2026</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </div>

          {/* Bottom Collector Stage Control Hint (matches screenshot exactly) */}
          <footer className="relative z-30 text-center pb-0.5">
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: showCard ? 1 : 0, y: showCard ? 0 : 6 }}
              transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-[9.5px] sm:text-[10.5px] font-medium tracking-[0.22em] uppercase text-[#9A8E7A]"
            >
              HOVER TO TILT <span className="mx-1.5 opacity-60">·</span> DRAG TO ROTATE{' '}
              <span className="mx-1.5 opacity-60">·</span> DOUBLE-CLICK TO FLIP
            </motion.p>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
