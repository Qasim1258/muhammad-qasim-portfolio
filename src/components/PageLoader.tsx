import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../utils/interactiveEffects';

export function PageLoader() {
  const [visible, setVisible] = useState(() => !prefersReducedMotion());
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (!visible) return;
    const fadeTimer = window.setTimeout(() => setFading(true), 420);
    const hideTimer = window.setTimeout(() => setVisible(false), 760);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#100903] transition-opacity duration-300 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative flex flex-col items-center gap-4">
        <div className="relative h-14 w-14 flex items-center justify-center">
          <span className="orbit-ring-cw absolute inset-0 rounded-full border border-[#FF6A19]/40 border-t-[#FF9A42]" />
          <span className="font-display text-lg font-semibold tracking-tight text-[#F5EBDD]">
            MQ
          </span>
        </div>
        <p className="text-xs tracking-[0.18em] text-[#B8A392] uppercase">
          Muhammad Qasim
        </p>
      </div>
    </div>
  );
}
