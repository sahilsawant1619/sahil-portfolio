import React, { useCallback, useEffect, useRef, useState } from 'react';

interface PullCordToggleProps {
  isDark: boolean;
  onToggle: () => void;
}

interface VerletNode {
  x: number;
  y: number;
  px: number;
  py: number;
}

const NODE_COUNT = 16;
const SVG_WIDTH = 220;
const ANCHOR_X = 136;
const CONSTRAINT_ITERATIONS = 12;
const PULL_THRESHOLD = 26;
const MAX_STRETCH = 78;

function getRestLength(viewportW: number, viewportH: number): number {
  if (viewportW < 640) {
    return Math.max(70, Math.min(92, Math.round(viewportH * 0.115)));
  }
  if (viewportW < 1024) {
    return Math.max(112, Math.min(156, Math.round(viewportH * 0.18)));
  }
  return Math.max(195, Math.min(315, Math.round(viewportH * 0.305)));
}

function buildSmoothPath(nodes: VerletNode[]): string {
  if (nodes.length < 2) return '';
  let d = `M ${nodes[0].x.toFixed(2)} ${nodes[0].y.toFixed(2)}`;
  for (let i = 1; i < nodes.length - 1; i++) {
    const mx = (nodes[i].x + nodes[i + 1].x) * 0.5;
    const my = (nodes[i].y + nodes[i + 1].y) * 0.5;
    d += ` Q ${nodes[i].x.toFixed(2)} ${nodes[i].y.toFixed(2)} ${mx.toFixed(2)} ${my.toFixed(2)}`;
  }
  const last = nodes[nodes.length - 1];
  d += ` L ${last.x.toFixed(2)} ${last.y.toFixed(2)}`;
  return d;
}

export const PullCordToggle: React.FC<PullCordToggleProps> = ({ isDark, onToggle }) => {
  const onToggleRef = useRef(onToggle);
  onToggleRef.current = onToggle;

  const restLenRef = useRef<number>(
    typeof window !== 'undefined' ? getRestLength(window.innerWidth, window.innerHeight) : 250
  );
  const svgHeightRef = useRef<number>(restLenRef.current + 170);
  const [svgHeight, setSvgHeight] = useState<number>(svgHeightRef.current);

  const nodesRef = useRef<VerletNode[]>([]);
  const draggingRef = useRef(false);
  const dragPointerIdRef = useRef<number | null>(null);
  const dragStartRef = useRef({ x: 0, y: 0, clientX: 0, clientY: 0, moved: false });
  const dragTargetRef = useRef({ x: ANCHOR_X, y: restLenRef.current });
  const toggledDuringDragRef = useRef(false);
  const clickTugTimeoutRef = useRef<number | null>(null);
  const clickTugActiveRef = useRef(false);
  const knobAngleRef = useRef(0);
  const knobAngVelRef = useRef(0);
  const reducedMotionRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const awakeFramesRef = useRef(0);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const shadowPathRef = useRef<SVGPathElement | null>(null);
  const basePathRef = useRef<SVGPathElement | null>(null);
  const braidDarkPathRef = useRef<SVGPathElement | null>(null);
  const braidLightPathRef = useRef<SVGPathElement | null>(null);
  const edgeHighlightPathRef = useRef<SVGPathElement | null>(null);
  const knobGroupRef = useRef<SVGGElement | null>(null);
  const hitButtonRef = useRef<HTMLButtonElement | null>(null);

  const initNodes = useCallback((len: number) => {
    const seg = len / (NODE_COUNT - 1);
    const list: VerletNode[] = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      const y = i * seg;
      list.push({ x: ANCHOR_X, y, px: ANCHOR_X, py: y });
    }
    nodesRef.current = list;
    knobAngleRef.current = 0;
    knobAngVelRef.current = 0;
  }, []);

  const syncDom = useCallback(() => {
    const nodes = nodesRef.current;
    if (nodes.length < 2) return;
    const d = buildSmoothPath(nodes);
    if (shadowPathRef.current) shadowPathRef.current.setAttribute('d', d);
    if (basePathRef.current) basePathRef.current.setAttribute('d', d);
    if (braidDarkPathRef.current) braidDarkPathRef.current.setAttribute('d', d);
    if (braidLightPathRef.current) braidLightPathRef.current.setAttribute('d', d);
    if (edgeHighlightPathRef.current) edgeHighlightPathRef.current.setAttribute('d', d);

    const tip = nodes[nodes.length - 1];
    const deg = (knobAngleRef.current * 180) / Math.PI;
    if (knobGroupRef.current) {
      knobGroupRef.current.setAttribute(
        'transform',
        `translate(${tip.x.toFixed(2)}, ${tip.y.toFixed(2)}) rotate(${deg.toFixed(2)})`
      );
    }
    if (hitButtonRef.current) {
      hitButtonRef.current.style.transform = `translate3d(${(tip.x - 28).toFixed(1)}px, ${(tip.y - 12).toFixed(1)}px, 0)`;
    }
  }, []);

  const stepPhysics = useCallback(() => {
    const nodes = nodesRef.current;
    if (nodes.length < 2) return;

    const restLen = restLenRef.current;
    let segLen = restLen / (NODE_COUNT - 1);

    // Slight elastic stretch while pulled past rest length
    if (draggingRef.current) {
      const dx = dragTargetRef.current.x - ANCHOR_X;
      const dy = dragTargetRef.current.y;
      const dist = Math.hypot(dx, dy);
      if (dist > restLen) {
        const extra = Math.min(MAX_STRETCH, (dist - restLen) * 0.58);
        segLen = (restLen + extra) / (NODE_COUNT - 1);
      }
    } else if (clickTugActiveRef.current) {
      segLen = (restLen + 30) / (NODE_COUNT - 1);
    }

    const damping = 0.982;
    const gravity = 0.88;

    // Verlet integration
    for (let i = 1; i < nodes.length; i++) {
      const n = nodes[i];
      const vx = (n.x - n.px) * damping;
      const vy = (n.y - n.py) * damping;
      n.px = n.x;
      n.py = n.y;
      n.x += vx;
      n.y += vy + gravity * (i === nodes.length - 1 ? 1.55 : 0.92);
    }

    const lastIdx = nodes.length - 1;
    if (draggingRef.current) {
      const dx = dragTargetRef.current.x - ANCHOR_X;
      const dy = Math.max(40, dragTargetRef.current.y);
      const dist = Math.hypot(dx, dy);
      const maxDist = restLen + MAX_STRETCH;
      const clampedX = dist > maxDist ? ANCHOR_X + (dx / dist) * maxDist : ANCHOR_X + dx;
      const clampedY = dist > maxDist ? (dy / dist) * maxDist : dy;
      nodes[lastIdx].x += (clampedX - nodes[lastIdx].x) * 0.65;
      nodes[lastIdx].y += (clampedY - nodes[lastIdx].y) * 0.65;
    } else if (clickTugActiveRef.current) {
      nodes[lastIdx].x += (ANCHOR_X - 2 - nodes[lastIdx].x) * 0.45;
      nodes[lastIdx].y += (restLen + 30 - nodes[lastIdx].y) * 0.5;
    }

    // Distance constraints
    for (let iter = 0; iter < CONSTRAINT_ITERATIONS; iter++) {
      nodes[0].x = ANCHOR_X;
      nodes[0].y = 0;

      for (let i = 0; i < lastIdx; i++) {
        const a = nodes[i];
        const b = nodes[i + 1];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 0.0001;
        const diff = (dist - segLen) / dist;

        if (i === 0) {
          b.x -= dx * diff;
          b.y -= dy * diff;
        } else if (i === lastIdx - 1 && (draggingRef.current || clickTugActiveRef.current)) {
          a.x += dx * diff;
          a.y += dy * diff;
        } else {
          // Slightly heavier bob at the end
          const wA = i === lastIdx - 1 ? 0.68 : 0.5;
          const wB = 1 - wA;
          a.x += dx * diff * wA;
          a.y += dy * diff * wA;
          b.x -= dx * diff * wB;
          b.y -= dy * diff * wB;
        }
      }

      // Soft top-edge boundary so whipping rope never flies off above screen abruptly
      for (let i = 1; i <= lastIdx; i++) {
        if (nodes[i].y < 4) nodes[i].y = 4;
      }
    }

    // Update knob rotation smoothly from lower rope tangent
    const prev = nodes[lastIdx - 2];
    const tip = nodes[lastIdx];
    const targetAngle = Math.atan2(-(tip.x - prev.x), Math.max(8, tip.y - prev.y));
    let deltaAngle = targetAngle - knobAngleRef.current;
    while (deltaAngle > Math.PI) deltaAngle -= Math.PI * 2;
    while (deltaAngle < -Math.PI) deltaAngle += Math.PI * 2;
    knobAngVelRef.current = (knobAngVelRef.current + deltaAngle * 0.24) * 0.82;
    knobAngleRef.current += knobAngVelRef.current;

    syncDom();

    // Sleep check for battery efficiency when completely settled
    if (draggingRef.current || clickTugActiveRef.current || awakeFramesRef.current > 0) {
      if (awakeFramesRef.current > 0) awakeFramesRef.current -= 1;
      rafRef.current = requestAnimationFrame(stepPhysics);
      return;
    }

    let kinetic = Math.abs(knobAngVelRef.current) * 10;
    for (let i = 1; i <= lastIdx; i++) {
      kinetic += Math.abs(nodes[i].x - nodes[i].px) + Math.abs(nodes[i].y - nodes[i].py);
    }
    if (kinetic > 0.045) {
      rafRef.current = requestAnimationFrame(stepPhysics);
    } else {
      // Snap cleanly to vertical rest
      initNodes(restLen);
      syncDom();
      rafRef.current = null;
    }
  }, [initNodes, syncDom]);

  const wakeSimulation = useCallback(
    (minFrames = 24) => {
      awakeFramesRef.current = Math.max(awakeFramesRef.current, minFrames);
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(stepPhysics);
      }
    },
    [stepPhysics]
  );

  // Trigger realistic upward S-curve whip matching the reference screen recording
  const applyWhipRecoil = useCallback(
    (strength = 1, sideBias = 1) => {
      if (reducedMotionRef.current) return;
      const nodes = nodesRef.current;
      const last = nodes.length - 1;
      if (last < 4) return;

      // Upward recoil on knob + crisp side flick (creates the S-wave shown in the video)
      nodes[last].py = nodes[last].y + 23 * strength;
      nodes[last].px = nodes[last].x - 16 * strength * sideBias;

      for (let i = 2; i < last; i++) {
        const t = i / last;
        // S-curve lateral wave: upper-middle arcs left while knob snaps right-upward
        const wave = Math.sin(t * Math.PI * 1.65) * 9.5 * strength * -sideBias;
        nodes[i].px = nodes[i].x - wave * 0.48;
        nodes[i].py = nodes[i].y + t * 14 * strength;
      }
      knobAngVelRef.current -= 0.42 * strength * sideBias;
      wakeSimulation(160);
    },
    [wakeSimulation]
  );

  const triggerClickPull = useCallback(() => {
    if (reducedMotionRef.current) {
      onToggleRef.current();
      return;
    }
    if (clickTugTimeoutRef.current !== null) {
      window.clearTimeout(clickTugTimeoutRef.current);
    }
    clickTugActiveRef.current = true;
    wakeSimulation(40);

    clickTugTimeoutRef.current = window.setTimeout(() => {
      clickTugActiveRef.current = false;
      onToggleRef.current();
      applyWhipRecoil(1.05, 1);
      clickTugTimeoutRef.current = null;
    }, 95);
  }, [applyWhipRecoil, wakeSimulation]);

  // Initial mount & resize responsiveness
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mq.matches;
    const onMqChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };
    mq.addEventListener('change', onMqChange);

    initNodes(restLenRef.current);
    syncDom();

    // Gentle settle sway on initial load
    if (!mq.matches) {
      const nodes = nodesRef.current;
      const last = nodes.length - 1;
      nodes[last].px = nodes[last].x - 2.4;
      wakeSimulation(40);
    }

    const handleResize = () => {
      const nextLen = getRestLength(window.innerWidth, window.innerHeight);
      if (Math.abs(nextLen - restLenRef.current) > 4) {
        restLenRef.current = nextLen;
        svgHeightRef.current = nextLen + 170;
        setSvgHeight(svgHeightRef.current);
        initNodes(nextLen);
        syncDom();
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      mq.removeEventListener('change', onMqChange);
      window.removeEventListener('resize', handleResize);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (clickTugTimeoutRef.current !== null) window.clearTimeout(clickTugTimeoutRef.current);
    };
  }, [initNodes, syncDom, wakeSimulation]);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.preventDefault();
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    draggingRef.current = true;
    dragPointerIdRef.current = e.pointerId;
    toggledDuringDragRef.current = false;
    e.currentTarget.setPointerCapture(e.pointerId);

    const localX = e.clientX - rect.left;
    const localY = e.clientY - rect.top;
    dragStartRef.current = {
      x: localX,
      y: localY,
      clientX: e.clientX,
      clientY: e.clientY,
      moved: false,
    };
    dragTargetRef.current = {
      x: nodesRef.current[NODE_COUNT - 1]?.x ?? ANCHOR_X,
      y: nodesRef.current[NODE_COUNT - 1]?.y ?? restLenRef.current,
    };
    wakeSimulation(60);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!draggingRef.current || dragPointerIdRef.current !== e.pointerId) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    const moveDist = Math.hypot(
      e.clientX - dragStartRef.current.clientX,
      e.clientY - dragStartRef.current.clientY
    );
    if (moveDist > 5) {
      dragStartRef.current.moved = true;
    }

    const targetX = e.clientX - rect.left;
    const targetY = e.clientY - rect.top - 10;
    dragTargetRef.current = { x: targetX, y: targetY };

    // Instant tactile pull-switch click once pulled down past threshold
    const pullDelta = targetY - restLenRef.current;
    if (!toggledDuringDragRef.current && pullDelta >= PULL_THRESHOLD + 12) {
      toggledDuringDragRef.current = true;
      onToggleRef.current();
    }
  };

  const finishDrag = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!draggingRef.current || dragPointerIdRef.current !== e.pointerId) return;
    draggingRef.current = false;
    dragPointerIdRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const pullDelta = dragTargetRef.current.y - restLenRef.current;
    const sideDelta = dragTargetRef.current.x - ANCHOR_X;
    const sideBias = sideDelta < -8 ? -1 : 1;

    if (!dragStartRef.current.moved) {
      triggerClickPull();
      return;
    }

    if (toggledDuringDragRef.current) {
      applyWhipRecoil(Math.min(1.25, 0.85 + Math.max(0, pullDelta) / 90), sideBias);
    } else if (pullDelta >= PULL_THRESHOLD) {
      onToggleRef.current();
      applyWhipRecoil(Math.min(1.2, 0.85 + pullDelta / 90), sideBias);
    } else {
      // Gentle free release swing
      wakeSimulation(110);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerClickPull();
    }
  };

  const shadowColor = isDark ? 'rgba(0, 0, 0, 0.72)' : 'rgba(26, 20, 15, 0.24)';

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed top-0 z-40 select-none"
      style={{
        width: `${SVG_WIDTH}px`,
        height: `${svgHeight}px`,
        right: `calc(clamp(14px, 3.2vw, 72px) - ${SVG_WIDTH - ANCHOR_X}px)`,
      }}
    >
      <svg
        width={SVG_WIDTH}
        height={svgHeight}
        viewBox={`0 0 ${SVG_WIDTH} ${svgHeight}`}
        fill="none"
        className="overflow-visible block"
        aria-hidden="true"
      >
        <defs>
          <filter id="cord-shadow-blur" x="-30%" y="-10%" width="180%" height="140%">
            <feGaussianBlur stdDeviation="2.6" />
          </filter>

          <filter id="knob-shadow-filter" x="-60%" y="-30%" width="240%" height="200%">
            <feDropShadow
              dx={isDark ? 4 : 4.5}
              dy={isDark ? 8 : 6.5}
              stdDeviation={isDark ? 5.5 : 4}
              floodColor={isDark ? '#000000' : '#1E1711'}
              floodOpacity={isDark ? 0.78 : 0.34}
            />
          </filter>

          <linearGradient id="brass-ferrule" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6D5327" />
            <stop offset="28%" stopColor="#E6CE91" />
            <stop offset="55%" stopColor="#B8934A" />
            <stop offset="82%" stopColor="#7C5E29" />
            <stop offset="100%" stopColor="#4A3615" />
          </linearGradient>

          <radialGradient id="walnut-knob" cx="34%" cy="46%" r="68%" fx="28%" fy="42%">
            <stop offset="0%" stopColor="#BD8754" />
            <stop offset="24%" stopColor="#8F5B31" />
            <stop offset="56%" stopColor="#5D3519" />
            <stop offset="84%" stopColor="#381E0C" />
            <stop offset="100%" stopColor="#211006" />
          </radialGradient>

          <linearGradient id="walnut-specular" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,232,204,0)" />
            <stop offset="50%" stopColor="rgba(255,232,204,0.34)" />
            <stop offset="100%" stopColor="rgba(255,232,204,0)" />
          </linearGradient>

          <clipPath id="knob-clip">
            <path d="M 0 9 C 3.4 9 5.5 14 7.8 20 C 10.6 27.5 10.4 37.8 4.8 42.4 C 2.1 44.4 -2.1 44.4 -4.8 42.4 C -10.4 37.8 -10.6 27.5 -7.8 20 C -5.5 14 -3.4 9 0 9 Z" />
          </clipPath>
        </defs>

        {/* Soft cast cord shadow */}
        <path
          ref={shadowPathRef}
          stroke={shadowColor}
          strokeWidth="5.2"
          strokeLinecap="round"
          transform="translate(5.5, 5)"
          filter="url(#cord-shadow-blur)"
        />

        {/* Braided linen rope core */}
        <path
          ref={basePathRef}
          stroke={isDark ? '#CFC5B4' : '#CBC1B0'}
          strokeWidth="4.6"
          strokeLinecap="round"
        />

        {/* Rope twist dark shadow groove */}
        <path
          ref={braidDarkPathRef}
          stroke={isDark ? '#756A5A' : '#857A69'}
          strokeWidth="4.2"
          strokeDasharray="2.6 4.2"
          strokeDashoffset="1.2"
          strokeLinecap="butt"
          opacity="0.72"
        />

        {/* Rope twist ivory fiber highlight */}
        <path
          ref={braidLightPathRef}
          stroke={isDark ? '#F1EAE0' : '#F4EFE7'}
          strokeWidth="2.8"
          strokeDasharray="3.2 3.6"
          strokeLinecap="round"
          transform="translate(-0.7, 0)"
          opacity="0.92"
        />

        {/* Crisp left highlight edge */}
        <path
          ref={edgeHighlightPathRef}
          stroke="rgba(255,252,246,0.45)"
          strokeWidth="1"
          transform="translate(-1.6, 0)"
        />

        {/* Brass ferrule + walnut teardrop acorn pull knob */}
        <g ref={knobGroupRef} filter="url(#knob-shadow-filter)">
          {/* Upper brass collar wrapping cord tip */}
          <rect x="-3.4" y="-1" width="6.8" height="3.2" rx="1.2" fill="url(#brass-ferrule)" />
          <rect x="-3.9" y="2.2" width="7.8" height="3.4" rx="1.2" fill="url(#brass-ferrule)" />
          <path d="M -3.5 5.4 L 3.5 5.4 L 4.4 9.8 L -4.4 9.8 Z" fill="url(#brass-ferrule)" />
          <line x1="-3.8" y1="2.2" x2="3.8" y2="2.2" stroke="#3F2D10" strokeWidth="0.6" opacity="0.65" />
          <line x1="-3.8" y1="5.4" x2="3.8" y2="5.4" stroke="#3F2D10" strokeWidth="0.6" opacity="0.7" />

          {/* Sculpted walnut teardrop body */}
          <path
            d="M 0 9 C 3.4 9 5.5 14 7.8 20 C 10.6 27.5 10.4 37.8 4.8 42.4 C 2.1 44.4 -2.1 44.4 -4.8 42.4 C -10.4 37.8 -10.6 27.5 -7.8 20 C -5.5 14 -3.4 9 0 9 Z"
            fill="url(#walnut-knob)"
          />

          {/* Subtle organic vertical woodgrain lines */}
          <g clipPath="url(#knob-clip)" opacity="0.34">
            <path d="M -6.2 10 C -8.6 22 -8.2 34 -4.2 44" stroke="#221107" strokeWidth="0.85" fill="none" />
            <path d="M -2.5 9.5 C -4.2 22 -4.0 34 -1.4 44" stroke="#D7A777" strokeWidth="0.7" fill="none" />
            <path d="M 1.4 9.5 C 2.9 22 2.4 34 0.8 44" stroke="#241207" strokeWidth="0.9" fill="none" />
            <path d="M 4.6 10.5 C 7.2 22 6.8 34 3.4 44" stroke="#180B04" strokeWidth="1.05" fill="none" />
            <ellipse cx="-3.6" cy="27" rx="2.4" ry="11.5" fill="url(#walnut-specular)" />
          </g>

          {/* Subtle top contact rim under brass collar */}
          <path
            d="M -3.9 9.7 Q 0 11.1 3.9 9.7"
            stroke="rgba(22,10,4,0.65)"
            strokeWidth="1.1"
            fill="none"
          />

          {/* Tiny subtle rim gleam on bottom left */}
          <path
            d="M -6.8 34.5 Q -5.2 40.2 -1.2 42.2"
            stroke="rgba(255,220,185,0.18)"
            strokeWidth="0.9"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      </svg>

      {/* Accessible interactive hit area tracking the knob position */}
      <button
        ref={hitButtonRef}
        type="button"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onKeyDown={handleKeyDown}
        aria-label={isDark ? 'Pull cord to switch to light mode' : 'Pull cord to switch to dark mode'}
        aria-pressed={isDark}
        title="Pull or click cord to toggle theme"
        className="pointer-events-auto absolute top-0 left-0 w-14 h-16 rounded-full cursor-grab active:cursor-grabbing bg-transparent border-0 p-0 touch-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5B31] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
      />
    </div>
  );
};
