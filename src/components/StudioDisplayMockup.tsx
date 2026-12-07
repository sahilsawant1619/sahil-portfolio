import React, { useState } from 'react';
import { ProjectCardData } from '../data/doorsData';

interface StudioDisplayMockupProps {
  variant: ProjectCardData['mockupVariant'];
  title: string;
  previewImage?: string;
}

const ScreenArtwork: React.FC<{ variant: ProjectCardData['mockupVariant'] }> = ({
  variant,
}) => {
  switch (variant) {
    case 'spendly':
      return (
        <div className="h-full w-full bg-[#0B0D10] text-[#F5F7FA] p-4 sm:p-5 flex flex-col justify-between font-sans select-none antialiased">
          {/* Top App Chrome */}
          <div className="flex items-center justify-between border-b border-white/[0.12] pb-2.5">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-md bg-gradient-to-br from-[#34D399] to-[#059669] flex items-center justify-center text-[10px] font-bold text-[#05140E] shadow-sm">
                S
              </span>
              <span className="text-[12px] font-semibold tracking-[-0.01em] text-white">
                Spendly
              </span>
              <span className="hidden sm:inline text-[10px] text-white/40 ml-1">
                / Dashboard
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-[#10B981]/15 border border-[#34D399]/35 text-[9.5px] font-mono font-medium text-[#6EE7B7]">
                Firebase Auth
              </span>
              <span className="hidden sm:inline text-[9.5px] font-mono text-white/60">
                Firestore Rules
              </span>
            </div>
          </div>

          {/* Main Dashboard Grid */}
          <div className="grid grid-cols-12 gap-3 my-auto py-2.5">
            {/* Left: Crisp SVG Bar + Trendline Chart */}
            <div className="col-span-7 rounded-xl bg-[#13171D] border border-white/[0.12] p-3 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[9.5px] font-mono uppercase tracking-[0.12em] text-white/60">
                    Spending Overview
                  </p>
                  <p className="text-[11px] font-semibold text-white mt-0.5">
                    Weekly Expense Activity
                  </p>
                </div>
                <span className="px-1.5 py-0.5 rounded bg-[#F59E0B]/15 border border-[#F59E0B]/35 text-[9px] font-mono text-[#FCD34D]">
                  7D View
                </span>
              </div>

              <div className="mt-2.5 w-full">
                <svg
                  viewBox="0 0 240 94"
                  className="w-full h-[86px] sm:h-[94px] block overflow-visible"
                  shapeRendering="geometricPrecision"
                >
                  <defs>
                    <linearGradient id="spendlyPeakBar" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#F59E0B" />
                      <stop offset="100%" stopColor="#B45309" />
                    </linearGradient>
                    <linearGradient id="spendlyStdBar" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#34D399" stopOpacity="0.88" />
                      <stop offset="100%" stopColor="#047857" stopOpacity="0.65" />
                    </linearGradient>
                  </defs>

                  {/* Crisp Horizontal Gridlines */}
                  <line x1="0" y1="14" x2="240" y2="14" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                  <line x1="0" y1="42" x2="240" y2="42" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                  <line x1="0" y1="70" x2="240" y2="70" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />

                  {/* Crisp Bars */}
                  {[
                    { day: 'Mon', x: 10, h: 30, peak: false },
                    { day: 'Tue', x: 44, h: 46, peak: false },
                    { day: 'Wed', x: 78, h: 36, peak: false },
                    { day: 'Thu', x: 112, h: 62, peak: true },
                    { day: 'Fri', x: 146, h: 44, peak: false },
                    { day: 'Sat', x: 180, h: 52, peak: false },
                    { day: 'Sun', x: 214, h: 38, peak: false },
                  ].map((bar) => (
                    <g key={bar.day}>
                      <rect
                        x={bar.x}
                        y={70 - bar.h}
                        width="18"
                        height={bar.h}
                        rx="3.5"
                        fill={bar.peak ? 'url(#spendlyPeakBar)' : 'url(#spendlyStdBar)'}
                      />
                      <text
                        x={bar.x + 9}
                        y="86"
                        textAnchor="middle"
                        fill={bar.peak ? '#FDE68A' : '#9CA3AF'}
                        fontSize="8.5"
                        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                        fontWeight={bar.peak ? '700' : '500'}
                      >
                        {bar.day}
                      </text>
                    </g>
                  ))}

                  {/* Crisp Trendline Overlay */}
                  <polyline
                    points="19,40 53,24 87,34 121,8 155,26 189,18 223,32"
                    fill="none"
                    stroke="#FDE68A"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="121" cy="8" r="3" fill="#FDE68A" stroke="#0B0D10" strokeWidth="1.2" />
                </svg>
              </div>
            </div>

            {/* Right: Crisp Transactions & Firestore Sync Panel */}
            <div className="col-span-5 flex flex-col gap-2.5">
              <div className="rounded-xl bg-[#13171D] border border-white/[0.12] p-2.5 flex-1">
                <div className="flex items-center justify-between">
                  <p className="text-[9px] font-mono uppercase tracking-[0.12em] text-white/60">
                    Transactions
                  </p>
                  <span className="text-[9px] font-mono text-[#6EE7B7]">Live</span>
                </div>
                <div className="mt-2 space-y-1.5">
                  {[
                    { name: 'Groceries', tag: 'Food', color: '#34D399' },
                    { name: 'Transit', tag: 'Travel', color: '#60A5FA' },
                    { name: 'Utilities', tag: 'Bills', color: '#FBBF24' },
                  ].map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between rounded-md bg-white/[0.04] border border-white/[0.07] px-2 py-1"
                    >
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span
                          className="w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="text-[10px] font-medium text-white/90 truncate">
                          {item.name}
                        </span>
                      </div>
                      <span className="text-[8.5px] font-mono text-white/60">
                        {item.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-[#0F241B] border border-[#34D399]/35 px-2.5 py-2">
                <p className="text-[9.5px] font-semibold text-[#6EE7B7]">
                  Per-User Firestore Sync
                </p>
                <p className="text-[8.5px] text-white/70 mt-0.5">
                  Analytics, charts &amp; account settings
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex items-center justify-between text-[9.5px] text-white/60 border-t border-white/[0.12] pt-2">
            <span className="font-mono text-white/75">spendly-six-xi.vercel.app</span>
            <span className="font-mono text-[#6EE7B7]">React · Firebase · Firestore</span>
          </div>
        </div>
      );

    case 'gitgrade':
      return (
        <div className="h-full w-full bg-[#0C0F16] text-[#F1F5F9] p-4 sm:p-5 flex flex-col justify-between font-sans select-none antialiased">
          <div className="flex items-center justify-between border-b border-white/[0.12] pb-2.5">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-md bg-gradient-to-br from-[#60A5FA] to-[#2563EB] flex items-center justify-center text-[10px] font-bold text-white">
                G
              </span>
              <span className="text-[12px] font-semibold tracking-[-0.01em] text-white">
                GitGrade
              </span>
              <span className="text-[10px] font-mono text-white/50">/ analyzer</span>
            </div>
            <span className="px-2 py-0.5 rounded bg-[#3B82F6]/15 border border-[#60A5FA]/35 text-[9.5px] font-mono font-medium text-[#93C5FD]">
              GitHub REST API
            </span>
          </div>

          <div className="my-auto py-2.5 space-y-2.5">
            {/* Crisp Repository Input Bar */}
            <div className="rounded-lg bg-[#141A24] border border-white/[0.14] px-3 py-2 flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] text-white/85 truncate">
                github.com/owner/repository
              </span>
              <span className="px-2.5 py-1 rounded-md bg-[#2563EB] text-[9.5px] font-semibold text-white shrink-0">
                Analyze Repo
              </span>
            </div>

            {/* Crisp Evaluation Row */}
            <div className="grid grid-cols-12 gap-2.5 items-stretch">
              <div className="col-span-4 rounded-xl bg-[#141A24] border border-white/[0.12] p-2.5 flex flex-col items-center justify-center">
                <svg viewBox="0 0 80 80" className="w-[62px] h-[62px]" shapeRendering="geometricPrecision">
                  <circle
                    cx="40"
                    cy="40"
                    r="30"
                    fill="none"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="6"
                  />
                  <circle
                    cx="40"
                    cy="40"
                    r="30"
                    fill="none"
                    stroke="#60A5FA"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray="146 188"
                    transform="rotate(-90 40 40)"
                  />
                  <text
                    x="40"
                    y="38"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="ui-sans-serif, system-ui, sans-serif"
                  >
                    AI
                  </text>
                  <text
                    x="40"
                    y="50"
                    textAnchor="middle"
                    fill="#93C5FD"
                    fontSize="7.5"
                    fontFamily="ui-monospace, monospace"
                  >
                    AUDIT
                  </text>
                </svg>
                <span className="text-[9px] font-mono text-white/65 mt-1">
                  Repo Health
                </span>
              </div>

              <div className="col-span-8 grid grid-cols-1 gap-1.5">
                {[
                  { label: 'Repository Structure', detail: 'Tree, README & modules', pct: 86, color: '#60A5FA' },
                  { label: 'Commit & Issue Health', detail: 'REST API metadata scan', pct: 78, color: '#34D399' },
                  { label: 'AI Code Quality Review', detail: 'Automated diagnostic report', pct: 82, color: '#A78BFA' },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="rounded-lg bg-[#141A24] border border-white/[0.11] px-2.5 py-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-semibold text-white">
                        {row.label}
                      </span>
                      <span className="text-[8.5px] font-mono text-white/60">
                        {row.detail}
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full rounded-full bg-white/[0.1] overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${row.pct}%`, backgroundColor: row.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[9.5px] text-white/60 border-t border-white/[0.12] pt-2">
            <span>GitGrade Hackathon 2025</span>
            <span className="font-mono text-[#93C5FD]">3-hour sprint · JS + AI</span>
          </div>
        </div>
      );

    case 'disasterflow':
      return (
        <div className="h-full w-full bg-[#0C0E11] text-[#F4F1EC] p-4 sm:p-5 flex flex-col justify-between font-sans select-none antialiased">
          <div className="flex items-center justify-between border-b border-white/[0.12] pb-2.5">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-md bg-gradient-to-br from-[#F59E0B] to-[#C2410C] flex items-center justify-center text-[10px] font-bold text-white">
                D
              </span>
              <span className="text-[12px] font-semibold tracking-[-0.01em] text-white">
                DisasterFlow
              </span>
            </div>
            <span className="px-2 py-0.5 rounded bg-[#F59E0B]/15 border border-[#FB923C]/40 text-[9.5px] font-mono font-medium text-[#FDBA74]">
              Motia · Node.js
            </span>
          </div>

          <div className="my-auto py-2.5 space-y-2.5">
            {/* Crisp SVG Workflow Node Graph */}
            <div className="rounded-xl bg-[#13171D] border border-white/[0.12] p-3">
              <svg
                viewBox="0 0 360 72"
                className="w-full h-[64px] sm:h-[72px] block"
                shapeRendering="geometricPrecision"
              >
                {/* Connecting Flow Arrows */}
                <line x1="104" y1="36" x2="128" y2="36" stroke="#FB923C" strokeWidth="2" />
                <polygon points="128,31 136,36 128,41" fill="#FB923C" />
                <line x1="228" y1="36" x2="252" y2="36" stroke="#34D399" strokeWidth="2" />
                <polygon points="252,31 260,36 252,41" fill="#34D399" />

                {/* Node 01 */}
                <rect x="4" y="10" width="100" height="52" rx="8" fill="#1B212A" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
                <text x="54" y="29" textAnchor="middle" fill="#9CA3AF" fontSize="8.5" fontFamily="ui-monospace, monospace">
                  STEP 01
                </text>
                <text x="54" y="46" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600" fontFamily="ui-sans-serif, system-ui">
                  Event Trigger
                </text>

                {/* Node 02 (Highlighted AI Step) */}
                <rect x="136" y="10" width="92" height="52" rx="8" fill="#2D1E16" stroke="#FB923C" strokeWidth="1.5" />
                <text x="182" y="29" textAnchor="middle" fill="#FDBA74" fontSize="8.5" fontFamily="ui-monospace, monospace">
                  STEP 02
                </text>
                <text x="182" y="46" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui">
                  AI Workflow
                </text>

                {/* Node 03 */}
                <rect x="260" y="10" width="96" height="52" rx="8" fill="#12241C" stroke="#34D399" strokeWidth="1.3" />
                <text x="308" y="29" textAnchor="middle" fill="#6EE7B7" fontSize="8.5" fontFamily="ui-monospace, monospace">
                  STEP 03
                </text>
                <text x="308" y="46" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600" fontFamily="ui-sans-serif, system-ui">
                  API Dispatch
                </text>
              </svg>
            </div>

            {/* Crisp API Test Console */}
            <div className="rounded-xl bg-[#07090C] border border-white/[0.12] px-3 py-2.5 font-mono text-[9.5px] space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[#34D399] font-semibold">
                  POST /api/workflows/dispatch
                </span>
                <span className="px-1.5 py-0.5 rounded bg-[#34D399]/15 text-[#6EE7B7] text-[8.5px]">
                  Postman Tested
                </span>
              </div>
              <p className="text-white/70">
                {`{ "engine": "motia", "runtime": "node.js", "pipeline": "automated" }`}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between text-[9.5px] text-white/60 border-t border-white/[0.12] pt-2">
            <span>WeMakeDevs Hackathon 2025</span>
            <span className="font-mono text-[#FDBA74]">Backend AI Automation</span>
          </div>
        </div>
      );

    case 'devsnippet':
      return (
        <div className="h-full w-full bg-[#0A0C10] text-[#F1F5F9] p-4 sm:p-5 flex flex-col justify-between font-sans select-none antialiased">
          {/* Top App Chrome */}
          <div className="flex items-center justify-between border-b border-white/[0.12] pb-2.5">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-md bg-gradient-to-br from-[#818CF8] to-[#4F46E5] flex items-center justify-center text-[10px] font-bold text-white shadow-sm">
                &lt;/&gt;
              </span>
              <span className="text-[12px] font-semibold tracking-[-0.01em] text-white">
                DevSnippet
              </span>
              <span className="hidden sm:inline text-[10px] font-mono text-white/45">
                / vault
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="px-2 py-0.5 rounded bg-[#6366F1]/15 border border-[#818CF8]/40 text-[9px] font-mono font-medium text-[#C7D2FE]">
                ⌘K Search
              </span>
              <span className="hidden sm:inline px-2 py-0.5 rounded bg-white/[0.06] border border-white/[0.12] text-[9px] font-mono text-white/75">
                JSON Backup
              </span>
            </div>
          </div>

          {/* Main Vault Layout */}
          <div className="grid grid-cols-12 gap-2.5 my-auto py-2.5 items-stretch">
            {/* Left Sidebar: Language & Prompt Filters */}
            <div className="col-span-4 rounded-xl bg-[#11151D] border border-white/[0.12] p-2.5 flex flex-col justify-between">
              <p className="text-[8.5px] font-mono uppercase tracking-[0.12em] text-white/55">
                Collections
              </p>
              <div className="mt-2 space-y-1">
                {[
                  { name: 'TypeScript', count: '12', active: true },
                  { name: 'AI Prompts', count: '08', active: false },
                  { name: 'React Hooks', count: '09', active: false },
                  { name: 'SQL / CLI', count: '06', active: false },
                ].map((item) => (
                  <div
                    key={item.name}
                    className={`flex items-center justify-between rounded-md px-2 py-1 text-[9.5px] ${
                      item.active
                        ? 'bg-[#6366F1]/22 border border-[#818CF8]/45 text-white font-semibold'
                        : 'text-white/70 border border-transparent'
                    }`}
                  >
                    <span className="truncate">{item.name}</span>
                    <span className="font-mono text-[8.5px] text-white/55">{item.count}</span>
                  </div>
                ))}
              </div>
              <p className="mt-2 pt-1.5 border-t border-white/[0.08] text-[8.5px] font-mono text-[#A5B4FC]">
                LocalStorage Sync
              </p>
            </div>

            {/* Right Code / Prompt Card */}
            <div className="col-span-8 rounded-xl bg-[#11151D] border border-white/[0.12] p-3 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[10.5px] font-semibold text-white truncate">
                    useDebounce.ts
                  </p>
                  <p className="text-[8.5px] font-mono text-white/55">
                    TypeScript · Reusable Hook
                  </p>
                </div>
                <span className="px-2 py-0.5 rounded bg-[#10B981]/18 border border-[#34D399]/40 text-[8.5px] font-mono text-[#6EE7B7] shrink-0">
                  1-Click Copy
                </span>
              </div>

              <div className="my-2 rounded-lg bg-[#07090D] border border-white/[0.1] p-2.5 font-mono text-[9px] leading-[1.55] space-y-0.5">
                <p>
                  <span className="text-[#C084FC]">export function</span>{' '}
                  <span className="text-[#60A5FA]">useDebounce</span>
                  <span className="text-white/80">&lt;T&gt;(val: T, ms = 250) {'{'}</span>
                </p>
                <p className="pl-2.5 text-white/75">
                  <span className="text-[#C084FC]">const</span> [d, setD] ={' '}
                  <span className="text-[#34D399]">useState</span>(val);
                </p>
                <p className="pl-2.5 text-white/70">
                  <span className="text-[#60A5FA]">useEffect</span>(() =&gt; {'{ /* timer */ }'}, [val, ms]);
                </p>
                <p className="pl-2.5">
                  <span className="text-[#C084FC]">return</span>{' '}
                  <span className="text-[#FDE68A]">d</span>;
                </p>
                <p className="text-white/80">{'}'}</p>
              </div>

              <div className="flex items-center justify-between text-[8.5px] font-mono text-white/60">
                <span>Syntax Highlighted</span>
                <span className="text-[#C7D2FE]">Export · Import JSON</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[9.5px] text-white/60 border-t border-white/[0.12] pt-2">
            <span className="font-mono text-white/75">dev-snippet-sepia.vercel.app</span>
            <span className="font-mono text-[#A5B4FC]">React · TypeScript · LocalStorage</span>
          </div>
        </div>
      );

    case 'backstory':
      return (
        <div className="h-full w-full bg-[#120E12] text-[#F7F1F5] p-4 sm:p-5 flex flex-col justify-between font-sans select-none antialiased">
          <div className="flex items-center justify-between border-b border-white/[0.12] pb-2.5">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-md bg-gradient-to-br from-[#D982B5] to-[#8A3B68] flex items-center justify-center text-[10px] font-bold text-white">
                B
              </span>
              <span className="text-[12px] font-semibold tracking-[-0.01em] text-white">
                Backstory-Checker
              </span>
            </div>
            <span className="px-2 py-0.5 rounded bg-[#D982B5]/15 border border-[#D982B5]/40 text-[9.5px] font-mono font-medium text-[#F3B8D8]">
              Pathway · Gemini API
            </span>
          </div>

          <div className="grid grid-cols-12 gap-3 my-auto py-2.5 items-stretch">
            {/* Left: Narrative Scanner */}
            <div className="col-span-6 rounded-xl bg-[#1A141A] border border-white/[0.12] p-3 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <p className="text-[9px] font-mono uppercase tracking-[0.12em] text-white/65">
                  500+ Page Corpus
                </p>
                <span className="text-[8.5px] font-mono text-[#F3B8D8]">NLP</span>
              </div>

              <div className="my-2.5 space-y-2">
                <div className="rounded-md bg-white/[0.04] border border-white/[0.08] p-2">
                  <p className="text-[8.5px] font-mono text-white/55">CHAPTER 04</p>
                  <p className="text-[9.5px] text-white/90 mt-0.5">
                    Character timeline &amp; origin facts indexed
                  </p>
                </div>
                <div className="rounded-md bg-[#3B1E2E] border border-[#E07EB2]/55 p-2">
                  <p className="text-[8.5px] font-mono text-[#F5B4D7] font-semibold">
                    PLOT-HOLE CHECK
                  </p>
                  <p className="text-[9.5px] text-white mt-0.5">
                    Cross-chapter continuity mismatch flagged
                  </p>
                </div>
              </div>

              <p className="text-[9px] font-mono text-white/65">
                Long-form consistency engine
              </p>
            </div>

            {/* Right: Evidence Dossier */}
            <div className="col-span-6 rounded-xl bg-[#241820] border border-[#C779A5]/45 p-3 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <p className="text-[10.5px] font-semibold text-white">
                    Evidence Dossier
                  </p>
                  <span className="px-1.5 py-0.5 rounded bg-[#D982B5]/20 text-[8.5px] font-mono text-[#F5C2DE]">
                    Verified
                  </span>
                </div>
                <p className="text-[9.5px] leading-[1.5] text-white/80 mt-2">
                  Retrieves supporting source-text passages to substantiate every detected logical contradiction.
                </p>
              </div>

              <div className="mt-2 pt-2 border-t border-white/[0.1] space-y-1">
                <div className="flex items-center justify-between text-[9px] font-mono">
                  <span className="text-white/65">Source Retrieval</span>
                  <span className="text-[#F5C2DE]">Pathway</span>
                </div>
                <div className="flex items-center justify-between text-[9px] font-mono">
                  <span className="text-white/65">Reasoning Layer</span>
                  <span className="text-[#F5C2DE]">Gemini API</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[9.5px] text-white/60 border-t border-white/[0.12] pt-2">
            <span>IIT Kharagpur Hackathon</span>
            <span className="font-mono text-[#F3B8D8]">Python · NLP · Retrieval</span>
          </div>
        </div>
      );

    case 'pulsepoint':
      return (
        <div className="h-full w-full bg-[#0D1014] text-[#F3F4F6] p-4 sm:p-5 flex flex-col justify-between font-sans select-none antialiased">
          <div className="flex items-center justify-between border-b border-white/[0.12] pb-2.5">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-md bg-gradient-to-br from-[#A3E635] to-[#4D7C0F] flex items-center justify-center text-[10px] font-bold text-[#0E1805]">
                P
              </span>
              <span className="text-[12px] font-semibold tracking-[-0.01em] text-white">
                PulsePoint AI
              </span>
            </div>
            <span className="px-2 py-0.5 rounded bg-[#A3E635]/15 border border-[#A3E635]/40 text-[9.5px] font-mono font-medium text-[#D9F99D]">
              Video-to-Shorts
            </span>
          </div>

          <div className="grid grid-cols-12 gap-3 my-auto py-2 items-center">
            {/* Left: 4-Stage Pipeline + Crisp Audio Waveform */}
            <div className="col-span-7 space-y-2">
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { num: '01', name: 'Whisper STT' },
                  { num: '02', name: 'Librosa Peaks' },
                  { num: '03', name: 'MediaPipe Face' },
                  { num: '04', name: 'MoviePy Render' },
                ].map((stage) => (
                  <div
                    key={stage.name}
                    className="rounded-lg bg-[#151A22] border border-white/[0.12] px-2.5 py-1.5"
                  >
                    <span className="font-mono text-[8.5px] text-[#BEF264] font-semibold">
                      {stage.num}
                    </span>
                    <p className="text-[9.5px] font-medium text-white truncate mt-0.5">
                      {stage.name}
                    </p>
                  </div>
                ))}
              </div>

              {/* Crisp Audio Energy Waveform SVG */}
              <div className="rounded-lg bg-[#151A22] border border-white/[0.12] px-2.5 py-2">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[8.5px] font-mono uppercase tracking-[0.1em] text-white/60">
                    Audio Peak Detection
                  </span>
                  <span className="text-[8.5px] font-mono text-[#BEF264]">Highlight Clip</span>
                </div>
                <svg viewBox="0 0 210 26" className="w-full h-[24px] block" shapeRendering="geometricPrecision">
                  {[
                    8, 12, 6, 15, 10, 18, 22, 24, 19, 14, 9, 11, 20, 25, 22, 16, 10, 7, 13, 17, 12, 8,
                  ].map((h, i) => {
                    const active = (i >= 5 && i <= 8) || (i >= 12 && i <= 15);
                    return (
                      <rect
                        key={i}
                        x={i * 9.5 + 2}
                        y={(26 - h) / 2}
                        width="5.5"
                        height={h}
                        rx="2"
                        fill={active ? '#A3E635' : 'rgba(255,255,255,0.25)'}
                      />
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Right: Crisp 9:16 Auto-Crop Frame */}
            <div className="col-span-5 flex justify-center">
              <div className="w-[86px] sm:w-[94px] aspect-[9/16] rounded-xl bg-gradient-to-b from-[#232833] to-[#11141B] border border-white/[0.22] p-2 flex flex-col justify-between shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="text-[7.5px] font-mono text-[#BEF264] font-semibold">
                    9:16
                  </span>
                  <span className="text-[7.5px] font-mono text-white/65">TRACK</span>
                </div>

                {/* Crisp Face-Tracking Reticle SVG */}
                <svg viewBox="0 0 60 64" className="w-full h-[64px] my-auto" shapeRendering="geometricPrecision">
                  {/* Face Silhouette */}
                  <circle cx="30" cy="24" r="10" fill="rgba(255,255,255,0.18)" />
                  <path d="M14 54 C14 41, 46 41, 46 54" fill="rgba(255,255,255,0.14)" />
                  {/* Precision MediaPipe Corner Brackets */}
                  <path d="M12 16 L12 10 L18 10" fill="none" stroke="#A3E635" strokeWidth="2" />
                  <path d="M42 10 L48 10 L48 16" fill="none" stroke="#A3E635" strokeWidth="2" />
                  <path d="M12 34 L12 40 L18 40" fill="none" stroke="#A3E635" strokeWidth="2" />
                  <path d="M42 40 L48 40 L48 34" fill="none" stroke="#A3E635" strokeWidth="2" />
                </svg>

                <div className="rounded bg-[#0B0D12]/90 border border-white/[0.14] px-1.5 py-1 text-center">
                  <p className="text-[7.5px] font-semibold text-[#FDE68A] leading-tight">
                    Auto-Captions
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[9.5px] text-white/60 border-t border-white/[0.12] pt-2">
            <span>ByteSize Sage AI Hackathon</span>
            <span className="font-mono text-[#D9F99D]">6-hour build · Python</span>
          </div>
        </div>
      );

    case 'farmers':
      return (
        <div className="h-full w-full bg-[#0C120E] text-[#F1F6F1] p-4 sm:p-5 flex flex-col justify-between font-sans select-none antialiased">
          <div className="flex items-center justify-between border-b border-white/[0.12] pb-2.5">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-md bg-gradient-to-br from-[#4ADE80] to-[#15803D] flex items-center justify-center text-[10px] font-bold text-[#05200E]">
                A
              </span>
              <span className="text-[12px] font-semibold tracking-[-0.01em] text-white">
                AI for Farmers
              </span>
            </div>
            <span className="px-2 py-0.5 rounded bg-[#4ADE80]/15 border border-[#4ADE80]/40 text-[9.5px] font-mono font-medium text-[#86EFAC]">
              YOLOv8 · Streamlit
            </span>
          </div>

          <div className="grid grid-cols-12 gap-3 my-auto py-2.5 items-stretch">
            {/* Left: Crisp YOLOv8 Leaf Detection Viewfinder */}
            <div className="col-span-6 rounded-xl bg-[#131F16] border border-[#4ADE80]/35 p-3 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-mono uppercase tracking-[0.12em] text-[#86EFAC]">
                  Vision Scan
                </span>
                <span className="text-[8.5px] font-mono text-white/75">YOLOv8</span>
              </div>

              <div className="my-2 rounded-lg bg-[#0A110C] border border-white/[0.12] p-2 flex items-center justify-center">
                <svg viewBox="0 0 150 72" className="w-full h-[64px]" shapeRendering="geometricPrecision">
                  {/* Crisp Botanical Leaf Vector */}
                  <path
                    d="M36 52 C44 20, 84 12, 114 20 C104 48, 72 60, 36 52 Z"
                    fill="#1F4D2E"
                    stroke="#4ADE80"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M36 52 Q72 36 112 21"
                    fill="none"
                    stroke="#86EFAC"
                    strokeWidth="1.2"
                  />
                  {/* Disease Spot Marker */}
                  <circle cx="80" cy="34" r="6" fill="#F59E0B" fillOpacity="0.35" stroke="#FBBF24" strokeWidth="1.2" />
                  {/* Precision Detection Bounding Box */}
                  <rect
                    x="60"
                    y="16"
                    width="44"
                    height="36"
                    rx="3"
                    fill="none"
                    stroke="#4ADE80"
                    strokeWidth="1.4"
                    strokeDasharray="4 2"
                  />
                  <rect x="60" y="6" width="58" height="11" rx="2" fill="#22C55E" />
                  <text
                    x="89"
                    y="14"
                    textAnchor="middle"
                    fill="#041509"
                    fontSize="7.5"
                    fontWeight="700"
                    fontFamily="ui-monospace, monospace"
                  >
                    CONFIDENCE
                  </text>
                </svg>
              </div>

              <span className="text-[9px] text-white/70">
                Image &amp; video-frame plant scan
              </span>
            </div>

            {/* Right: Multilingual Advisory Panel */}
            <div className="col-span-6 rounded-xl bg-[#141A16] border border-white/[0.12] p-3 flex flex-col justify-between">
              <div>
                <p className="text-[10.5px] font-semibold text-white">
                  Multilingual Advice
                </p>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {[
                    { lang: 'English', active: true },
                    { lang: 'हिन्दी', active: false },
                    { lang: 'मराठी', active: false },
                  ].map((item) => (
                    <span
                      key={item.lang}
                      className={`px-2 py-0.5 rounded text-[9px] font-medium border ${
                        item.active
                          ? 'bg-[#22C55E]/20 border-[#4ADE80]/55 text-[#BBF7D0]'
                          : 'bg-white/[0.06] border-white/[0.12] text-white/85'
                      }`}
                    >
                      {item.lang}
                    </span>
                  ))}
                </div>
                <p className="text-[9px] leading-[1.5] text-white/75 mt-2.5">
                  Actionable crop-care guidance paired with local SQLite scan history.
                </p>
              </div>

              <span className="text-[9px] font-mono text-[#86EFAC] pt-2 border-t border-white/[0.1]">
                SQLite · Groq / Gemini APIs
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[9.5px] text-white/60 border-t border-white/[0.12] pt-2">
            <span>Plant-disease detection &amp; guidance</span>
            <span className="font-mono text-[#86EFAC]">Python · YOLOv8</span>
          </div>
        </div>
      );

    case 'sqlregex':
      return (
        <div className="h-full w-full bg-[#0A0E12] text-[#F1F5F9] p-4 sm:p-5 flex flex-col justify-between font-sans select-none antialiased">
          {/* Top App Chrome */}
          <div className="flex items-center justify-between border-b border-white/[0.12] pb-2.5">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-md bg-gradient-to-br from-[#38BDF8] to-[#0284C7] flex items-center justify-center text-[9.5px] font-bold text-[#041420] shadow-sm">
                SQL
              </span>
              <span className="text-[12px] font-semibold tracking-[-0.01em] text-white">
                SQL &amp; Regex Whisperer
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="px-2 py-0.5 rounded bg-[#38BDF8]/15 border border-[#38BDF8]/40 text-[9px] font-mono font-medium text-[#7DD3FC]">
                English / हिन्दी
              </span>
              <span className="hidden sm:inline text-[9px] font-mono text-white/60">
                Gemini API
              </span>
            </div>
          </div>

          {/* Main Synthesizer Body */}
          <div className="my-auto py-2.5 space-y-2.5">
            {/* Natural Language Prompt Input */}
            <div className="rounded-lg bg-[#121922] border border-white/[0.14] px-3 py-2 flex items-center justify-between gap-2">
              <span className="text-[9.5px] text-white/85 truncate">
                &ldquo;Top 5 active users with verified Gmail addresses&rdquo;
              </span>
              <span className="px-2 py-0.5 rounded bg-[#0284C7] text-[8.5px] font-semibold text-white shrink-0">
                PostgreSQL
              </span>
            </div>

            {/* Output Split: SQL Query + Live Regex Sandbox */}
            <div className="grid grid-cols-12 gap-2.5 items-stretch">
              {/* Generated SQL */}
              <div className="col-span-7 rounded-xl bg-[#070B0F] border border-white/[0.12] p-2.5 flex flex-col justify-between font-mono">
                <div className="flex items-center justify-between">
                  <span className="text-[8.5px] uppercase tracking-[0.12em] text-[#7DD3FC]">
                    Synthesized SQL
                  </span>
                  <span className="text-[8px] text-white/50">Multi-dialect</span>
                </div>
                <div className="my-1.5 text-[8.8px] leading-[1.55] space-y-0.5">
                  <p>
                    <span className="text-[#38BDF8] font-semibold">SELECT</span>{' '}
                    <span className="text-white/90">id, email, score</span>
                  </p>
                  <p>
                    <span className="text-[#38BDF8] font-semibold">FROM</span>{' '}
                    <span className="text-[#FDE68A]">users</span>{' '}
                    <span className="text-[#38BDF8] font-semibold">WHERE</span>{' '}
                    <span className="text-white/85">active = true</span>
                  </p>
                  <p>
                    <span className="text-[#38BDF8] font-semibold">ORDER BY</span>{' '}
                    <span className="text-white/85">score DESC LIMIT 5;</span>
                  </p>
                </div>
                <span className="text-[8px] text-[#6EE7B7]">
                  Clause-by-clause breakdown ready
                </span>
              </div>

              {/* Interactive Regex Sandbox */}
              <div className="col-span-5 rounded-xl bg-[#121922] border border-[#38BDF8]/30 p-2.5 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-[8.5px] font-mono uppercase tracking-[0.12em] text-[#7DD3FC]">
                    Regex Sandbox
                  </span>
                  <span className="text-[8px] font-mono text-[#6EE7B7]">Live</span>
                </div>

                <div className="my-1.5 rounded bg-[#070B0F] border border-white/[0.1] px-2 py-1.5 font-mono text-[8.5px] text-[#FDE68A] truncate">
                  /^[\w.-]+@gmail\.com$/i
                </div>

                <div className="space-y-1 text-[8.5px] font-mono">
                  <div className="flex items-center justify-between text-[#6EE7B7]">
                    <span className="truncate">dev@gmail.com</span>
                    <span>MATCH</span>
                  </div>
                  <div className="flex items-center justify-between text-white/45">
                    <span className="truncate">test@yahoo.in</span>
                    <span>NO</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[9.5px] text-white/60 border-t border-white/[0.12] pt-2">
            <span className="font-mono text-white/75 truncate">
              sql-regex-whisperer-five.vercel.app
            </span>
            <span className="font-mono text-[#7DD3FC] shrink-0 ml-2">
              React · TS · Gemini API
            </span>
          </div>
        </div>
      );

    case 'leetcode':
      return (
        <div className="h-full w-full bg-[#111214] text-[#F5F3EE] p-4 sm:p-5 flex flex-col justify-between font-sans select-none antialiased">
          <div className="flex items-center justify-between border-b border-white/[0.12] pb-2.5">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-md bg-gradient-to-br from-[#FBBF24] to-[#D97706] flex items-center justify-center text-[10px] font-bold text-[#1A1102]">
                L
              </span>
              <span className="text-[12px] font-semibold tracking-[-0.01em] text-white">
                LeetCode Profile
              </span>
            </div>
            <span className="px-2 py-0.5 rounded bg-[#F59E0B]/15 border border-[#FBBF24]/40 text-[9.5px] font-mono font-medium text-[#FDE68A]">
              Java · DSA
            </span>
          </div>

          <div className="grid grid-cols-12 gap-3 my-auto py-2.5 items-center">
            <div className="col-span-7 space-y-2.5">
              <div>
                <p className="text-[9.5px] font-mono uppercase tracking-[0.14em] text-white/60">
                  Solved Milestone
                </p>
                <p className="text-[40px] sm:text-[46px] font-bold tracking-[-0.03em] tabular-nums leading-none mt-1 text-white">
                  220+
                </p>
                <p className="text-[10.5px] text-white/75 mt-1.5">
                  Data Structures &amp; Algorithms
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {['Arrays', 'Trees & Graphs', 'DP', 'Java'].map((topic) => (
                  <span
                    key={topic}
                    className="px-2 py-0.5 rounded bg-white/[0.06] border border-white/[0.12] text-[9px] font-mono text-white/85"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            <div className="col-span-5 flex flex-col items-center justify-center">
              <svg viewBox="0 0 112 112" className="w-[100px] h-[100px] sm:w-[108px] sm:h-[108px]" shapeRendering="geometricPrecision">
                <circle
                  cx="56"
                  cy="56"
                  r="44"
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="8"
                />
                <circle
                  cx="56"
                  cy="56"
                  r="44"
                  fill="none"
                  stroke="#34D399"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray="88 276"
                  transform="rotate(-90 56 56)"
                />
                <circle
                  cx="56"
                  cy="56"
                  r="44"
                  fill="none"
                  stroke="#FBBF24"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray="116 276"
                  strokeDashoffset="-96"
                  transform="rotate(-90 56 56)"
                />
                <text
                  x="56"
                  y="52"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="14"
                  fontWeight="700"
                  fontFamily="ui-sans-serif, system-ui"
                >
                  220+
                </text>
                <text
                  x="56"
                  y="67"
                  textAnchor="middle"
                  fill="#FDE68A"
                  fontSize="8.5"
                  fontFamily="ui-monospace, monospace"
                >
                  SOLVED
                </text>
              </svg>
            </div>
          </div>

          <div className="flex items-center justify-between text-[9.5px] text-white/60 border-t border-white/[0.12] pt-2">
            <span className="font-mono text-white/75">leetcode.com/u/a1ZFNJaz9X</span>
            <span className="font-mono text-[#FDE68A]">Complexity-aware Java</span>
          </div>
        </div>
      );

    case 'codeforces':
      return (
        <div className="h-full w-full bg-[#0E1117] text-[#F1F5F9] p-4 sm:p-5 flex flex-col justify-between font-sans select-none antialiased">
          <div className="flex items-center justify-between border-b border-white/[0.12] pb-2.5">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-md bg-gradient-to-br from-[#60A5FA] to-[#1D4ED8] flex items-center justify-center text-[10px] font-bold text-white">
                CF
              </span>
              <span className="text-[12px] font-semibold tracking-[-0.01em] text-white">
                Codeforces
              </span>
            </div>
            <span className="px-2 py-0.5 rounded bg-[#3B82F6]/15 border border-[#60A5FA]/40 text-[9.5px] font-mono font-medium text-[#93C5FD]">
              @sahilsawant1619
            </span>
          </div>

          <div className="grid grid-cols-12 gap-3 my-auto py-2.5 items-center">
            <div className="col-span-6">
              <p className="text-[9.5px] font-mono uppercase tracking-[0.14em] text-white/60">
                Verified Practice
              </p>
              <p className="text-[40px] sm:text-[46px] font-bold tracking-[-0.03em] tabular-nums leading-none mt-1 text-white">
                50+
              </p>
              <p className="text-[10.5px] text-white/75 mt-1.5 leading-snug">
                Algorithmic reasoning &amp; timed implementation
              </p>
            </div>

            <div className="col-span-6 rounded-xl bg-[#151B26] border border-white/[0.12] p-3">
              <p className="text-[9px] font-mono uppercase tracking-[0.12em] text-[#93C5FD]">
                Focus Areas
              </p>
              <div className="mt-2 space-y-1.5">
                {[
                  { name: 'Greedy & Math', w: '84%', color: '#60A5FA' },
                  { name: 'Binary Search', w: '74%', color: '#38BDF8' },
                  { name: 'Implementation', w: '90%', color: '#818CF8' },
                ].map((bar) => (
                  <div key={bar.name}>
                    <div className="flex justify-between text-[9px] text-white/85">
                      <span>{bar.name}</span>
                    </div>
                    <div className="mt-1 h-1.5 w-full rounded-full bg-white/[0.1] overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: bar.w, backgroundColor: bar.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[9.5px] text-white/60 border-t border-white/[0.12] pt-2">
            <span className="font-mono text-white/75 truncate">
              codeforces.com/profile/sahilsawant1619
            </span>
            <span className="font-mono text-[#93C5FD] shrink-0 ml-2">Problem Solving</span>
          </div>
        </div>
      );

    case 'hackerrank':
      return (
        <div className="h-full w-full bg-[#0D1310] text-[#F1F6F2] p-4 sm:p-5 flex flex-col justify-between font-sans select-none antialiased">
          <div className="flex items-center justify-between border-b border-white/[0.12] pb-2.5">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-md bg-gradient-to-br from-[#34D399] to-[#059669] flex items-center justify-center text-[10px] font-bold text-[#05180E]">
                H
              </span>
              <span className="text-[12px] font-semibold tracking-[-0.01em] text-white">
                HackerRank
              </span>
            </div>
            <span className="px-2 py-0.5 rounded bg-[#10B981]/15 border border-[#34D399]/40 text-[9.5px] font-mono font-medium text-[#6EE7B7]">
              @sahilsawant1619
            </span>
          </div>

          <div className="my-auto py-2.5 grid grid-cols-2 gap-3">
            {/* Silver Java Badge Card */}
            <div className="rounded-xl bg-[#161B20] border border-[#CBD5E1]/30 p-3 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-[9px] font-mono uppercase tracking-[0.14em] text-[#CBD5E1] font-semibold">
                    Silver Badge
                  </p>
                  <p className="text-[20px] font-bold mt-0.5 text-white leading-tight">
                    Java
                  </p>
                </div>
                <svg viewBox="0 0 40 44" className="w-9 h-10 shrink-0" shapeRendering="geometricPrecision">
                  <defs>
                    <linearGradient id="silverHex" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#F8FAFC" />
                      <stop offset="55%" stopColor="#94A3B8" />
                      <stop offset="100%" stopColor="#475569" />
                    </linearGradient>
                  </defs>
                  <polygon
                    points="20,2 38,12 38,32 20,42 2,32 2,12"
                    fill="url(#silverHex)"
                    stroke="#E2E8F0"
                    strokeWidth="1.2"
                  />
                  <text
                    x="20"
                    y="25"
                    textAnchor="middle"
                    fill="#0F172A"
                    fontSize="11"
                    fontWeight="800"
                    fontFamily="ui-sans-serif, system-ui"
                  >
                    JV
                  </text>
                </svg>
              </div>
              <p className="text-[9.5px] text-white/75 mt-2.5">
                Core language &amp; OOP track
              </p>
            </div>

            {/* Bronze Python Badge Card */}
            <div className="rounded-xl bg-[#221914] border border-[#D99B66]/45 p-3 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-[9px] font-mono uppercase tracking-[0.14em] text-[#F1B986] font-semibold">
                    Bronze Badge
                  </p>
                  <p className="text-[20px] font-bold mt-0.5 text-white leading-tight">
                    Python
                  </p>
                </div>
                <svg viewBox="0 0 40 44" className="w-9 h-10 shrink-0" shapeRendering="geometricPrecision">
                  <defs>
                    <linearGradient id="bronzeHex" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#F5C79B" />
                      <stop offset="55%" stopColor="#C27D4B" />
                      <stop offset="100%" stopColor="#7C431E" />
                    </linearGradient>
                  </defs>
                  <polygon
                    points="20,2 38,12 38,32 20,42 2,32 2,12"
                    fill="url(#bronzeHex)"
                    stroke="#F5C79B"
                    strokeWidth="1.2"
                  />
                  <text
                    x="20"
                    y="25"
                    textAnchor="middle"
                    fill="#1C0E05"
                    fontSize="11"
                    fontWeight="800"
                    fontFamily="ui-sans-serif, system-ui"
                  >
                    PY
                  </text>
                </svg>
              </div>
              <p className="text-[9.5px] text-white/75 mt-2.5">
                Scripting &amp; logic track
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between text-[9.5px] text-white/60 border-t border-white/[0.12] pt-2">
            <span className="font-mono text-white/75 truncate">
              hackerrank.com/profile/sahilsawant1619
            </span>
            <span className="font-mono text-[#6EE7B7] shrink-0 ml-2">Verified Badges</span>
          </div>
        </div>
      );
  }
};

export const StudioDisplayMockup: React.FC<StudioDisplayMockupProps> = React.memo(({
  variant,
  title,
  previewImage,
}) => {
  const [imgError, setImgError] = useState(false);
  const showPhoto = Boolean(previewImage) && !imgError;

  return (
    <div className="relative w-full max-w-[540px] mx-auto flex flex-col items-center">
      {/* Razor-sharp straight-on Apple Studio Display chassis (zero 3D rotateY blur!) */}
      <div className="w-full">
        <div
          className="relative w-full aspect-[16/10] rounded-[18px] sm:rounded-[20px] p-[10px] sm:p-[12px] bg-[#0B0C0E] ring-1 ring-inset ring-white/[0.14]"
          style={{
            boxShadow:
              '0 0 0 1.5px #C8C5C0, 0 24px 44px -14px rgba(0, 0, 0, 0.32), 0 8px 18px -6px rgba(0, 0, 0, 0.2)',
          }}
        >
          {/* Centered micro-camera lens dot in top bezel */}
          <span
            aria-hidden="true"
            className="absolute top-[4.5px] sm:top-[5px] left-1/2 -translate-x-1/2 w-[4px] h-[4px] rounded-full bg-[#242830] ring-1 ring-white/10"
          />

          {/* Pure 2D pixel-aligned HD screen viewport */}
          <div className="relative h-full w-full rounded-[8px] sm:rounded-[10px] overflow-hidden bg-[#0B0D10] ring-1 ring-white/[0.08]">
            {showPhoto ? (
              <img
                src={previewImage}
                alt={`${title} preview`}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <ScreenArtwork variant={variant} />
            )}
          </div>
        </div>
      </div>

      {/* Sculpted brushed-aluminum Apple Studio Display stand */}
      <div aria-hidden="true" className="relative flex flex-col items-center -mt-[1px]">
        <div
          className="w-[66px] sm:w-[78px] h-[42px] sm:h-[50px]"
          style={{
            background:
              'linear-gradient(90deg, #8F8D8A 0%, #D9D7D4 24%, #F2EFEA 52%, #B9B7B3 82%, #858380 100%)',
            clipPath: 'polygon(10% 0%, 90% 0%, 100% 100%, 0% 100%)',
            boxShadow: 'inset 0 6px 10px rgba(0,0,0,0.22)',
          }}
        />
        <div
          className="w-[152px] sm:w-[184px] h-[6px] rounded-full -mt-[1px]"
          style={{
            background:
              'linear-gradient(90deg, #9C9A96 0%, #E7E5E2 35%, #F6F4F1 55%, #B5B3AF 100%)',
            boxShadow: '0 8px 18px rgba(0,0,0,0.22)',
          }}
        />
      </div>
    </div>
  );
});
