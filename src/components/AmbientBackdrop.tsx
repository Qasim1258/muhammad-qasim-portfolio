import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../utils/interactiveEffects';

const PARTICLES = [
  { top: '12%', left: '8%', size: 3, duration: '8s', delay: '0s' },
  { top: '24%', left: '82%', size: 4, duration: '11s', delay: '1.2s' },
  { top: '38%', left: '19%', size: 2.5, duration: '9.5s', delay: '2.1s' },
  { top: '48%', left: '91%', size: 3.5, duration: '10s', delay: '0.6s' },
  { top: '62%', left: '12%', size: 3, duration: '12s', delay: '1.8s' },
  { top: '74%', left: '76%', size: 2.5, duration: '8.5s', delay: '2.6s' },
  { top: '86%', left: '34%', size: 4, duration: '10.5s', delay: '0.9s' },
  { top: '18%', left: '54%', size: 2.5, duration: '9s', delay: '3.1s' },
  { top: '55%', left: '46%', size: 3, duration: '11.5s', delay: '1.5s' },
  { top: '92%', left: '88%', size: 3, duration: '9.2s', delay: '2.2s' },
];

export function AmbientBackdrop() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (!spotlightRef.current) return;
      spotlightRef.current.style.transform = `translate3d(${e.clientX - 300}px, ${e.clientY - 300}px, 0)`;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle architectural grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(245,235,221,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,235,221,0.5) 1px, transparent 1px)',
          backgroundSize: '84px 84px',
        }}
      />

      {/* Primary Hero Amber Aurora Orb */}
      <div
        className="aurora-orb absolute -top-48 left-1/2 h-[640px] w-[780px] -translate-x-1/2 rounded-full blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 106, 25, 0.24) 0%, rgba(255, 154, 66, 0.08) 45%, transparent 72%)',
        }}
      />

      {/* Secondary Left Warm Espresso Glow */}
      <div
        className="aurora-orb absolute top-[42%] -left-56 h-[520px] w-[520px] rounded-full blur-[130px]"
        style={{
          animationDelay: '-5s',
          background:
            'radial-gradient(circle, rgba(255, 106, 25, 0.14) 0%, rgba(29, 16, 8, 0.4) 55%, transparent 75%)',
        }}
      />

      {/* Tertiary Right Bottom Amber Beam */}
      <div
        className="aurora-orb absolute bottom-[-160px] right-[-140px] h-[540px] w-[620px] rounded-full blur-[140px]"
        style={{
          animationDelay: '-8s',
          background:
            'radial-gradient(circle, rgba(255, 154, 66, 0.16) 0%, rgba(255, 106, 25, 0.06) 50%, transparent 74%)',
        }}
      />

      {/* Subtle Diagonal Warm Light Beam */}
      <div
        className="absolute -top-32 right-[8%] h-[780px] w-[180px] rotate-[28deg] opacity-[0.07] blur-2xl"
        style={{
          background: 'linear-gradient(180deg, #FF9A42 0%, rgba(255,106,25,0.2) 55%, transparent 100%)',
        }}
      />

      {/* Mouse-Following Subtle Ambient Spotlight */}
      <div
        ref={spotlightRef}
        className="hidden lg:block fixed top-0 left-0 h-[600px] w-[600px] rounded-full opacity-35 blur-[100px] transition-transform duration-300 ease-out"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 106, 25, 0.16) 0%, rgba(255, 154, 66, 0.05) 42%, transparent 70%)',
          willChange: 'transform',
        }}
      />

      {/* Floating Ambient Orange Particles */}
      {PARTICLES.map((particle, idx) => (
        <span
          key={idx}
          className="ambient-particle absolute rounded-full bg-[#FF9A42]"
          style={
            {
              top: particle.top,
              left: particle.left,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              boxShadow: '0 0 12px rgba(255, 106, 25, 0.7)',
              '--duration': particle.duration,
              '--delay': particle.delay,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
