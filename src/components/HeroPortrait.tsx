import React, { useEffect, useRef, useState } from 'react';

interface HeroPortraitProps {
  portraitUrl: string;
  fullName: string;
  isDark: boolean;
  abilityCardLabel: string;
  onOpenAbilityCard: () => void;
  onPortraitChange?: (url: string) => void;
}

export const HeroPortrait: React.FC<HeroPortraitProps> = ({
  portraitUrl,
  fullName,
  isDark,
  abilityCardLabel,
  onOpenAbilityCard,
  onPortraitChange,
}) => {
  const [customUrl, setCustomUrl] = useState<string>('');
  const [imgFailed, setImgFailed] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setImgFailed(false);
  }, [portraitUrl, customUrl]);

  useEffect(() => {
    return () => {
      if (customUrl) URL.revokeObjectURL(customUrl);
    };
  }, [customUrl]);

  const activeSrc = customUrl || portraitUrl;
  const showImage = Boolean(activeSrc) && !imgFailed;

  const loadFile = (file: File | undefined) => {
    if (!file || !file.type.startsWith('image/')) return;
    if (customUrl) URL.revokeObjectURL(customUrl);
    const nextUrl = URL.createObjectURL(file);
    setCustomUrl(nextUrl);
    onPortraitChange?.(nextUrl);
    setImgFailed(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    loadFile(e.dataTransfer.files?.[0]);
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragOver(true);
      }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={handleDrop}
      className="relative h-full w-full max-w-[390px] sm:max-w-[440px] lg:max-w-[540px] xl:max-w-[590px] flex items-end justify-center lg:justify-end select-none"
    >
      {showImage ? (
        <div className="relative h-[94%] lg:h-[93%] xl:h-[95%] w-full flex items-end justify-center lg:justify-end">
          {/* Soft architectural studio rim glow behind portrait so dark blazer separates cleanly in dark mode */}
          {isDark && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 bottom-0 top-[8%] rounded-full opacity-90 transition-opacity duration-500"
              style={{
                background: isHovered
                  ? 'radial-gradient(ellipse 62% 62% at 54% 46%, rgba(230, 198, 174, 0.14) 0%, rgba(160, 130, 118, 0.05) 48%, transparent 74%)'
                  : 'radial-gradient(ellipse 60% 60% at 54% 46%, rgba(255, 248, 240, 0.11) 0%, rgba(180, 172, 166, 0.04) 48%, transparent 74%)',
              }}
            />
          )}
          <img
            src={activeSrc}
            alt={`${fullName} portrait`}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            draggable={false}
            className="relative z-10 h-full w-auto max-w-full object-contain object-bottom pointer-events-none transition-[filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              filter: isHovered
                ? isDark
                  ? 'grayscale(0%) contrast(1.04) brightness(1.04) saturate(1.04)'
                  : 'grayscale(0%) contrast(1.02) saturate(1.04)'
                : isDark
                  ? 'grayscale(100%) contrast(1.06) brightness(1.06)'
                  : 'grayscale(100%) contrast(1.05)',
            }}
          />
        </div>
      ) : (
        /* Editorial monochrome tailored-suit cutout placeholder matching exact hero proportions until Sahil supplies his photo */
        <div
          className="relative h-[94%] lg:h-[92%] xl:h-[95%] w-full flex items-end justify-center lg:justify-end"
          aria-label={`${fullName} portrait placeholder`}
        >
          <svg
            viewBox="0 0 460 580"
            className="h-full w-auto max-w-full overflow-visible transition-[filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              filter: isHovered
                ? 'grayscale(0%) contrast(1.04)'
                : 'grayscale(100%) contrast(1.05)',
            }}
            fill="none"
            role="img"
            aria-label="Portrait placeholder silhouette"
          >
            <defs>
              {/* Soft volumetric lighting on suit */}
              <linearGradient id="suit-body" x1="18%" y1="12%" x2="86%" y2="95%">
                <stop offset="0%" stopColor={isDark ? '#454243' : '#403E3D'} />
                <stop offset="48%" stopColor={isDark ? '#2F2C2D' : '#2C2A29'} />
                <stop offset="100%" stopColor={isDark ? '#201E1F' : '#1E1C1B'} />
              </linearGradient>

              <linearGradient id="suit-lapel" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={isDark ? '#545052' : '#4E4B49'} />
                <stop offset="100%" stopColor={isDark ? '#272425' : '#242221'} />
              </linearGradient>

              <linearGradient id="suit-rim-warm" x1="0%" y1="0%" x2="100%" y2="85%">
                <stop offset="0%" stopColor="#9A535C" stopOpacity={isHovered ? 0.55 : 0} />
                <stop offset="60%" stopColor="#6D3F47" stopOpacity={isHovered ? 0.18 : 0} />
                <stop offset="100%" stopColor="#2A2829" stopOpacity="0" />
              </linearGradient>

              <linearGradient id="shirt-grad" x1="25%" y1="0%" x2="75%" y2="100%">
                <stop offset="0%" stopColor={isDark ? '#EAE6E2' : '#F3F1EE'} />
                <stop offset="60%" stopColor={isDark ? '#D4CFCB' : '#DDD9D5'} />
                <stop offset="100%" stopColor={isDark ? '#B7B2AE' : '#C2BEBA'} />
              </linearGradient>

              <linearGradient id="skin-tone" x1="28%" y1="15%" x2="75%" y2="92%">
                <stop offset="0%" stopColor={isHovered ? '#DFC1AE' : isDark ? '#CFCAC6' : '#CBC6C1'} />
                <stop offset="55%" stopColor={isHovered ? '#C6A08A' : isDark ? '#B3AEA9' : '#B0ABA6'} />
                <stop offset="100%" stopColor={isHovered ? '#A47D67' : isDark ? '#8F8A85' : '#8D8883'} />
              </linearGradient>

              <linearGradient id="neck-shadow" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor={isHovered ? '#8E6854' : '#736E6A'} />
                <stop offset="55%" stopColor={isHovered ? '#C29B84' : '#AAA5A0'} />
                <stop offset="100%" stopColor={isHovered ? '#B58D76' : '#96918C'} />
              </linearGradient>

              <radialGradient id="hair-vol" cx="42%" cy="32%" r="65%">
                <stop offset="0%" stopColor={isDark ? '#3B3839' : '#3A3736'} />
                <stop offset="55%" stopColor={isDark ? '#232122' : '#232120'} />
                <stop offset="100%" stopColor={isDark ? '#141213' : '#161413'} />
              </radialGradient>

              <pattern
                id="tie-stripes"
                width="14"
                height="14"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(38)"
              >
                <rect width="14" height="14" fill="#2A2827" />
                <rect width="2.4" height="14" fill="#6F6C69" opacity="0.58" />
                <rect x="4" width="0.9" height="14" fill="#8C8985" opacity="0.32" />
              </pattern>

              <linearGradient id="arm-crevice" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#121010" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#121010" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Hair back crown */}
            <path
              d="M 164 134 C 142 102 156 54 196 36 C 232 20 282 28 306 60 C 328 90 326 132 308 158 C 296 176 286 184 274 188 L 182 184 C 170 172 162 152 164 134 Z"
              fill="url(#hair-vol)"
            />

            {/* Ears */}
            <ellipse cx="177" cy="160" rx="8.5" ry="16" fill="url(#neck-shadow)" />
            <ellipse cx="294" cy="158" rx="9" ry="16.5" fill="url(#neck-shadow)" />

            {/* Neck */}
            <path
              d="M 205 212 L 200 264 L 284 268 L 274 206 Z"
              fill="url(#neck-shadow)"
            />

            {/* Sculpted Head Form (minimalist editorial plane, no cartoon face) */}
            <path
              d="M 178 134 C 178 96 202 74 236 74 C 272 74 294 98 294 138 C 294 176 276 218 242 226 C 228 229 216 226 204 216 C 186 198 178 166 178 134 Z"
              fill="url(#skin-tone)"
            />

            {/* Subtle jaw / cheek studio lighting shadow */}
            <path
              d="M 182 162 C 186 192 204 214 234 222 C 216 210 202 188 196 160 Z"
              fill="#000000"
              opacity="0.08"
            />
            <path
              d="M 204 214 C 218 228 242 232 264 216 C 254 236 226 242 204 230 Z"
              fill="#000000"
              opacity="0.14"
            />

            {/* Textured Hair Fringe */}
            <path
              d="M 164 128 C 154 96 176 52 214 40 C 248 29 294 40 310 76 C 320 100 314 132 298 148 C 292 128 282 118 268 112 C 254 106 238 116 220 116 C 202 116 190 126 180 144 C 172 140 167 134 164 128 Z"
              fill="url(#hair-vol)"
            />
            <path
              d="M 186 78 C 208 56 246 50 278 66 C 252 60 220 66 198 86 Z"
              fill="#FFFFFF"
              opacity="0.07"
            />

            {/* Crisp White Dress Shirt */}
            <path
              d="M 192 252 L 238 244 L 290 250 L 302 365 L 234 452 L 184 360 Z"
              fill="url(#shirt-grad)"
            />

            {/* Striped Tie */}
            <path d="M 225 286 L 248 286 L 244 307 L 228 307 Z" fill="#1F1D1C" />
            <path
              d="M 228 307 L 244 307 L 254 438 L 224 452 L 216 432 Z"
              fill="url(#tie-stripes)"
            />
            <path
              d="M 225 286 L 248 286 L 244 307 L 228 307 Z"
              fill="url(#tie-stripes)"
              opacity="0.7"
            />

            {/* Shirt Collar Points */}
            <path
              d="M 200 242 L 228 292 L 204 306 L 190 264 Z"
              fill="#F5F3F0"
              stroke="rgba(0,0,0,0.08)"
              strokeWidth="1"
            />
            <path
              d="M 278 238 L 246 292 L 274 306 L 288 262 Z"
              fill="#ECEAE6"
              stroke="rgba(0,0,0,0.08)"
              strokeWidth="1"
            />

            {/* Double-Breasted Tailored Blazer Outer Silhouette */}
            <path
              d="M 198 248 L 116 286 C 90 298 76 322 72 356 L 52 580 L 420 580 L 414 364 C 412 326 396 298 368 284 L 284 244 L 270 302 L 228 450 L 192 312 Z"
              fill="url(#suit-body)"
            />

            {/* Subtle warm hover rim glow on shoulders/collar matching reference dark-mode video */}
            <path
              d="M 198 248 L 116 286 C 90 298 76 322 72 356 L 62 470 L 215 440 L 192 312 Z"
              fill="url(#suit-rim-warm)"
            />
            <path
              d="M 284 244 L 368 284 C 396 298 412 326 414 364 L 416 470 L 250 440 L 270 302 Z"
              fill="url(#suit-rim-warm)"
            />

            {/* Left & Right Peak Lapels */}
            <path
              d="M 196 250 L 154 316 L 172 332 L 158 346 L 216 462 L 226 452 L 196 310 Z"
              fill="url(#suit-lapel)"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="0.9"
            />
            <path
              d="M 284 246 L 330 318 L 308 334 L 324 348 L 246 470 L 232 454 L 274 306 Z"
              fill="url(#suit-lapel)"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="0.9"
            />

            {/* Front Double-Breasted Jacket Overlap Seam & Buttons */}
            <path
              d="M 216 462 L 204 580"
              stroke="rgba(0,0,0,0.45)"
              strokeWidth="2"
            />
            <circle cx="242" cy="496" r="5.2" fill="#181616" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" />
            <circle cx="300" cy="496" r="5.2" fill="#181616" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" />
            <circle cx="240" cy="548" r="5.2" fill="#181616" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" />
            <circle cx="298" cy="548" r="5.2" fill="#181616" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" />

            {/* Sleeve crease shadows */}
            <path
              d="M 122 396 C 126 456 122 520 116 580 L 138 580 C 142 520 144 456 138 392 Z"
              fill="url(#arm-crevice)"
            />
            <path
              d="M 358 394 C 354 456 356 520 360 580 L 338 580 C 334 520 334 456 340 390 Z"
              fill="url(#arm-crevice)"
              opacity="0.75"
            />

            {/* Breast pocket welt */}
            <path
              d="M 296 392 L 334 398"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>

          {/* Discreet hover-only local preview control so at rest the frame stays pure & exact */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(e) => loadFile(e.target.files?.[0])}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className={`absolute top-[42%] left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full text-[11px] font-medium tracking-[-0.01em] backdrop-blur-md border transition-opacity duration-200 cursor-pointer whitespace-nowrap ${
              isHovered || isDragOver
                ? 'opacity-90 pointer-events-auto'
                : 'opacity-0 pointer-events-none'
            } ${
              isDark
                ? 'bg-[#1A1819]/80 border-white/15 text-[#DED9D4]'
                : 'bg-[#F5F2EE]/85 border-black/12 text-[#2A2725]'
            }`}
          >
            {isDragOver ? 'Drop cutout image' : 'Portrait placeholder · Preview photo'}
          </button>
        </div>
      )}

      {/* Floating glassmorphic "My ability card" button anchored identically over lower-left torso */}
      <button
        type="button"
        onClick={onOpenAbilityCard}
        className="absolute left-[11%] sm:left-[12%] lg:left-[8%] xl:left-[10%] bottom-[13.5%] sm:bottom-[14.5%] z-20 px-5 sm:px-6 py-3 sm:py-3.5 rounded-full text-[12.5px] sm:text-[13.5px] font-medium tracking-[-0.01em] text-[#F5F2EE] bg-[#1E1C1C]/86 dark:bg-[#232021]/84 backdrop-blur-md border border-white/16 shadow-[0_12px_30px_-6px_rgba(0,0,0,0.42)] transition-all duration-200 hover:bg-[#141212] dark:hover:bg-[#2E2A2C] hover:border-white/26 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
      >
        {abilityCardLabel}
      </button>
    </div>
  );
};
