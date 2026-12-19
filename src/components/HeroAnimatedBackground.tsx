import { useEffect, useRef } from 'react';

interface HeroParticle {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: string;
  delay: string;
  color: string;
  driftClass: string;
  desktopOnly?: boolean;
}

const HERO_PARTICLES: HeroParticle[] = [
  { id: 1, left: '8%', top: '22%', size: 3, duration: '15s', delay: '-2s', color: '#38BDF8', driftClass: 'danova-particle-a' },
  { id: 2, left: '16%', top: '68%', size: 2.5, duration: '19s', delay: '-7s', color: '#22D3EE', driftClass: 'danova-particle-b' },
  { id: 3, left: '28%', top: '34%', size: 2, duration: '17s', delay: '-11s', color: '#93C5FD', driftClass: 'danova-particle-c' },
  { id: 4, left: '42%', top: '76%', size: 3, duration: '21s', delay: '-4s', color: '#38BDF8', driftClass: 'danova-particle-a' },
  { id: 5, left: '53%', top: '18%', size: 2.5, duration: '16s', delay: '-9s', color: '#60A5FA', driftClass: 'danova-particle-b' },
  { id: 6, left: '64%', top: '58%', size: 3.5, duration: '18s', delay: '-1s', color: '#22D3EE', driftClass: 'danova-particle-c' },
  { id: 7, left: '74%', top: '26%', size: 2.5, duration: '14s', delay: '-6s', color: '#BAE6FD', driftClass: 'danova-particle-a' },
  { id: 8, left: '85%', top: '72%', size: 3, duration: '20s', delay: '-13s', color: '#38BDF8', driftClass: 'danova-particle-b' },
  { id: 9, left: '92%', top: '38%', size: 2, duration: '16s', delay: '-5s', color: '#818CF8', driftClass: 'danova-particle-c' },
  // Extra particles displayed on tablet/desktop only for lighter mobile GPU load
  { id: 10, left: '12%', top: '48%', size: 2, duration: '22s', delay: '-8s', color: '#7DD3FC', driftClass: 'danova-particle-b', desktopOnly: true },
  { id: 11, left: '23%', top: '16%', size: 2.5, duration: '18s', delay: '-12s', color: '#60A5FA', driftClass: 'danova-particle-c', desktopOnly: true },
  { id: 12, left: '35%', top: '56%', size: 2, duration: '15s', delay: '-3s', color: '#22D3EE', driftClass: 'danova-particle-a', desktopOnly: true },
  { id: 13, left: '47%', top: '40%', size: 3, duration: '23s', delay: '-15s', color: '#93C5FD', driftClass: 'danova-particle-b', desktopOnly: true },
  { id: 14, left: '58%', top: '82%', size: 2.5, duration: '17s', delay: '-6s', color: '#38BDF8', driftClass: 'danova-particle-c', desktopOnly: true },
  { id: 15, left: '68%', top: '14%', size: 2, duration: '19s', delay: '-10s', color: '#A5B4FC', driftClass: 'danova-particle-a', desktopOnly: true },
  { id: 16, left: '79%', top: '46%', size: 2.5, duration: '16s', delay: '-2s', color: '#67E8F9', driftClass: 'danova-particle-b', desktopOnly: true },
  { id: 17, left: '88%', top: '20%', size: 2, duration: '20s', delay: '-14s', color: '#38BDF8', driftClass: 'danova-particle-c', desktopOnly: true },
  { id: 18, left: '95%', top: '62%', size: 2.5, duration: '18s', delay: '-9s', color: '#60A5FA', driftClass: 'danova-particle-a', desktopOnly: true },
];

export function HeroAnimatedBackground() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    const section = el?.parentElement;
    if (!el || !section) return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
    if (prefersReduced || !isFinePointer) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let active = false;

    const tick = () => {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;
      el.style.setProperty('--hero-px', currentX.toFixed(4));
      el.style.setProperty('--hero-py', currentY.toFixed(4));

      if (Math.abs(targetX - currentX) > 0.001 || Math.abs(targetY - currentY) > 0.001) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        active = false;
      }
    };

    const startTick = () => {
      if (!active) {
        active = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      targetX = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2));
      targetY = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2));
      startTick();
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
      startTick();
    };

    section.addEventListener('pointermove', onPointerMove, { passive: true });
    section.addEventListener('pointerleave', onPointerLeave, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      section.removeEventListener('pointermove', onPointerMove);
      section.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="danova-hero-bg-root pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* Layer 1: Deep midnight navy foundation gradient */}
      <div className="danova-hero-base absolute inset-0" />

      {/* Layer 2: Slowly drifting electric-blue / cyan / subtle indigo mesh layers */}
      <div className="danova-hero-parallax-slow absolute -inset-[12%]">
        <div className="danova-hero-mesh-1 absolute inset-0" />
        <div className="danova-hero-mesh-2 absolute inset-0" />
      </div>

      {/* Layer 3: Soft glowing ambient orbs */}
      <div className="danova-hero-parallax-mid absolute inset-0">
        <div className="danova-hero-orb danova-hero-orb-1" />
        <div className="danova-hero-orb danova-hero-orb-2" />
        <div className="danova-hero-orb danova-hero-orb-3 hidden sm:block" />
      </div>

      {/* Layer 4: Delicate precision digital grid fading smoothly at edges */}
      <div className="danova-hero-grid absolute inset-0" />

      {/* Layer 5: Abstract luminous orbital curves behind the portrait side */}
      <svg
        className="danova-hero-curves danova-hero-parallax-deep absolute inset-0 h-full w-full"
        viewBox="0 0 1440 760"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id="danovaCurveGradA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0" />
            <stop offset="45%" stopColor="#38BDF8" stopOpacity="0.28" />
            <stop offset="75%" stopColor="#3B82F6" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="danovaCurveGradB" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#67E8F9" stopOpacity="0" />
            <stop offset="48%" stopColor="#38BDF8" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="danovaArcGlow" cx="72%" cy="46%" r="36%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#060A18" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="1040" cy="340" r="390" fill="url(#danovaArcGlow)" />
        <ellipse
          cx="1045"
          cy="345"
          rx="320"
          ry="290"
          stroke="url(#danovaCurveGradA)"
          strokeWidth="1.25"
          className="danova-hero-orbit-a"
        />
        <ellipse
          cx="1045"
          cy="345"
          rx="425"
          ry="345"
          stroke="url(#danovaCurveGradB)"
          strokeWidth="1"
          strokeDasharray="10 14"
          className="danova-hero-orbit-b"
        />
        <path
          d="M-80 540 C 260 400, 620 670, 1020 450 C 1210 345, 1340 210, 1540 260"
          stroke="url(#danovaCurveGradA)"
          strokeWidth="1.5"
          className="danova-hero-curve-drift"
        />
        <path
          d="M-60 220 C 290 120, 580 340, 960 190 C 1180 105, 1330 220, 1540 160"
          stroke="url(#danovaCurveGradB)"
          strokeWidth="1"
          className="danova-hero-curve-drift-alt hidden sm:block"
        />
      </svg>

      {/* Layer 6: Smooth flowing electric-blue & cyan light waves */}
      <div className="danova-hero-waves absolute inset-x-0 bottom-0 h-[56%] sm:h-[62%]">
        <svg
          className="danova-hero-wave danova-hero-wave-1 absolute bottom-0 left-[-10%] h-full w-[120%]"
          viewBox="0 0 1600 420"
          preserveAspectRatio="none"
          fill="none"
        >
          <defs>
            <linearGradient id="danovaWaveFill1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.02" />
              <stop offset="35%" stopColor="#2563EB" stopOpacity="0.14" />
              <stop offset="68%" stopColor="#22D3EE" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#6366F1" stopOpacity="0.04" />
            </linearGradient>
            <linearGradient id="danovaWaveStroke1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
              <stop offset="30%" stopColor="#38BDF8" stopOpacity="0.32" />
              <stop offset="65%" stopColor="#22D3EE" stopOpacity="0.36" />
              <stop offset="100%" stopColor="#60A5FA" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 245 C 240 175, 480 310, 760 225 C 1030 145, 1300 285, 1600 205 L1600 420 L0 420 Z"
            fill="url(#danovaWaveFill1)"
          />
          <path
            d="M0 245 C 240 175, 480 310, 760 225 C 1030 145, 1300 285, 1600 205"
            stroke="url(#danovaWaveStroke1)"
            strokeWidth="1.4"
          />
        </svg>

        <svg
          className="danova-hero-wave danova-hero-wave-2 absolute bottom-0 left-[-10%] h-full w-[120%]"
          viewBox="0 0 1600 420"
          preserveAspectRatio="none"
          fill="none"
        >
          <defs>
            <linearGradient id="danovaWaveFill2" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.03" />
              <stop offset="40%" stopColor="#0EA5E9" stopOpacity="0.11" />
              <stop offset="75%" stopColor="#3B82F6" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#060A18" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="danovaWaveStroke2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#60A5FA" stopOpacity="0" />
              <stop offset="38%" stopColor="#60A5FA" stopOpacity="0.22" />
              <stop offset="72%" stopColor="#22D3EE" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#818CF8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 295 C 280 235, 560 350, 860 268 C 1140 192, 1360 320, 1600 250 L1600 420 L0 420 Z"
            fill="url(#danovaWaveFill2)"
          />
          <path
            d="M0 295 C 280 235, 560 350, 860 268 C 1140 192, 1360 320, 1600 250"
            stroke="url(#danovaWaveStroke2)"
            strokeWidth="1.15"
          />
        </svg>
      </div>

      {/* Layer 7: Soft floating glowing light particles */}
      <div className="danova-hero-parallax-deep absolute inset-0">
        {HERO_PARTICLES.map((p) => (
          <span
            key={p.id}
            className={`danova-hero-particle ${p.driftClass} ${p.desktopOnly ? 'hidden sm:block' : ''}`}
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
              boxShadow: `0 0 ${p.size * 4}px ${p.color}`,
              animationDuration: p.duration,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>

      {/* Layer 8: Soft readability scrim so hero text & buttons remain razor-sharp */}
      <div className="danova-hero-scrim absolute inset-0" />
    </div>
  );
}
