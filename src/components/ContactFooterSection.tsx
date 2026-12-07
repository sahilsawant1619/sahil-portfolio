import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUp, ArrowUpRight } from 'lucide-react';
import { DOORS_DATA, DoorId } from '../data/doorsData';
import { HERO_CONTENT } from '../data/heroContent';

interface ContactFooterSectionProps {
  isDark: boolean;
  clock: { time: string; date: string };
  onSelectDoor: (doorId: DoorId) => void;
  onSeeWork: () => void;
  onNavigateHome: () => void;
  onNavigateToStory: () => void;
  onConnectClick: () => void;
}

export const ContactFooterSection: React.FC<ContactFooterSectionProps> = ({
  isDark,
  clock,
  onSelectDoor,
  onSeeWork,
  onNavigateHome,
  onNavigateToStory,
  onConnectClick,
}) => {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <footer
      id="contact"
      aria-label="Contact and footer"
      className="relative w-full pt-8 sm:pt-10 bg-[#FAF8F5] dark:bg-[#171616] transition-colors duration-500 overflow-hidden"
    >
      {/* Seamless continuation of Timeline Milestone 05 warm amber glow + diagonal pinstripes behind rounded top corners */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[150px] z-0">
        <div
          className="absolute inset-0"
          style={{
            background: isDark
              ? 'radial-gradient(ellipse 46% 120% at 0% 10%, rgba(188, 152, 76, 0.24) 0%, transparent 72%)'
              : 'radial-gradient(ellipse 46% 120% at 0% 10%, rgba(235, 206, 140, 0.78) 0%, transparent 72%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: isDark
              ? 'repeating-linear-gradient(45deg, transparent 0px, transparent 20px, rgba(255,255,255,0.022) 20px, rgba(255,255,255,0.022) 21px)'
              : 'repeating-linear-gradient(45deg, transparent 0px, transparent 20px, rgba(23,21,21,0.022) 20px, rgba(23,21,21,0.022) 21px)',
          }}
        />
      </div>

      {/* Rounded Matte Obsidian-Charcoal Footer Sheet */}
      <div className="relative z-10 w-full rounded-t-[28px] sm:rounded-t-[34px] bg-[#1A1818] dark:bg-[#111010] text-[#E8E4E0] border-t border-white/[0.06] shadow-[0_-18px_50px_-20px_rgba(0,0,0,0.28)]">
        <div className="w-full max-w-[1000px] mx-auto px-6 sm:px-10 lg:px-8 pt-14 sm:pt-[76px] pb-7 sm:pb-8">
          {/* Upper Contact CTA Block */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[780px]"
          >
            {/* Availability Status Eyebrow */}
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span
                aria-hidden="true"
                className="w-[7px] h-[7px] rounded-full bg-[#68A866] ring-[3px] ring-[#68A866]/20"
              />
              <span className="font-mono text-[10px] sm:text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#8E8A85]">
                {HERO_CONTENT.footer.availability} · REMOTE-FIRST
              </span>
            </div>

            {/* Giant Two-Tone Display Headline */}
            <h2 className="font-bold tracking-[-0.042em] leading-[1.03] text-[clamp(2.35rem,5.0vw,4.75rem)]">
              <span className="block text-[#E8E4E0]">Need something built?</span>
              <span className="block text-[#706E6C]">Let&apos;s make it happen.</span>
            </h2>

            {/* Concise Bio (aligned strictly with Sahil's USER_CONTENT_TEMPLATE.md) */}
            <p className="mt-4 max-w-[440px] text-[13.5px] sm:text-[14px] leading-[1.6] text-[#A29E99]">
              I build full-stack web applications, AI-powered tools, and backend workflows.
              Tell me what you&apos;re working on or reach out for internships and collaborations.
            </p>

            {/* Dual Pill CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onConnectClick}
                className="group inline-flex items-center gap-3.5 h-[44px] sm:h-[46px] pl-6 pr-2 rounded-full bg-[#ECE8E3] text-[#171515] hover:bg-white text-[13.5px] font-medium tracking-[-0.01em] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ECE8E3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1818]"
              >
                <span>Let&apos;s Connect</span>
                <span className="w-8 h-8 rounded-full bg-[#171515] text-[#ECE8E3] flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.1} aria-hidden="true" />
                </span>
              </button>

              <button
                type="button"
                onClick={onSeeWork}
                className="inline-flex items-center justify-center h-[44px] sm:h-[46px] px-6 rounded-full border border-white/[0.16] bg-transparent hover:bg-white/[0.06] hover:border-white/[0.28] text-[#E8E4E0] text-[13.5px] font-medium tracking-[-0.01em] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1818]"
              >
                See my work
              </button>
            </div>
          </motion.div>

          {/* Hairline Architectural Divider */}
          <div className="w-full h-px bg-white/[0.08] mt-11 sm:mt-14 mb-7 sm:mb-8" />

          {/* 3-Column Footer Directory: WORK · NAVIGATE · STATUS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 pb-8 sm:pb-10">
            {/* Column 1: WORK (Sahil's exact 4 doors) */}
            <div className="sm:col-span-2 md:col-span-6">
              <h3 className="font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-[#76726D] mb-3.5">
                Work
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 max-w-[440px]">
                {DOORS_DATA.map((door) => (
                  <button
                    key={door.id}
                    type="button"
                    onClick={() => onSelectDoor(door.id)}
                    className="text-left text-[13px] sm:text-[13.5px] font-medium text-[#E0DCD7] hover:text-white transition-colors duration-200 w-fit cursor-pointer focus-visible:outline-none focus-visible:underline underline-offset-4"
                  >
                    {door.navLabel}
                  </button>
                ))}
              </div>
            </div>

            {/* Column 2: NAVIGATE */}
            <div className="md:col-span-3">
              <h3 className="font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-[#76726D] mb-3.5">
                Navigate
              </h3>
              <ul className="flex flex-col gap-2 text-[13px] sm:text-[13.5px] font-medium text-[#E0DCD7]">
                <li>
                  <button
                    type="button"
                    onClick={onNavigateHome}
                    className="hover:text-white transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:underline underline-offset-4"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onNavigateToStory}
                    className="hover:text-white transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:underline underline-offset-4"
                  >
                    My story
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onConnectClick}
                    className="hover:text-white transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:underline underline-offset-4"
                  >
                    Contact
                  </button>
                </li>
                <li className="pt-0.5 flex items-center gap-3.5 text-[12px] text-[#9A958F]">
                  <a
                    href={HERO_CONTENT.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white transition-colors duration-200"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </a>
                  <a
                    href={HERO_CONTENT.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white transition-colors duration-200"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: STATUS */}
            <div className="md:col-span-3">
              <h3 className="font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-[#76726D] mb-3.5">
                Status
              </h3>
              <ul className="flex flex-col gap-2 text-[13px] sm:text-[13.5px] font-medium text-[#E0DCD7]">
                <li>Open to opportunities</li>
                <li>Remote-first · Kolhapur, India</li>
                <li className="tabular-nums text-[#C9C5BF]">
                  Local time {clock.time}
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Copyright, Direct Email & Back-to-Top Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-[11.5px] text-[#7D7974]">
            <span>© 2026 Sahil Sawant. Designed and built by Sahil.</span>

            <a
              href={`mailto:${HERO_CONTENT.email}`}
              className="underline decoration-white/25 underline-offset-4 hover:text-[#E8E4E0] hover:decoration-white/60 transition-colors duration-200"
            >
              {HERO_CONTENT.email}
            </a>

            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 text-[#A29E99] hover:text-[#F2EEEA] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:underline underline-offset-4"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3 h-3" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
