import type React from 'react';

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Updates CSS custom properties (--mouse-x, --mouse-y) for cursor-following orange spotlight
 * and applies subtle 3D perspective tilt on hover.
 */
export function handleCardPointerMove(
  event: React.MouseEvent<HTMLElement>,
  enableTilt = true
): void {
  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  target.style.setProperty('--mouse-x', `${x}px`);
  target.style.setProperty('--mouse-y', `${y}px`);

  if (!enableTilt || prefersReducedMotion()) return;
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const centerX = rect.width / 2;
  const centerY = rect.height / 2;
  const rotateX = ((y - centerY) / centerY) * -4.5;
  const rotateY = ((x - centerX) / centerX) * 4.5;

  target.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
}

export function handleCardPointerLeave(event: React.MouseEvent<HTMLElement>): void {
  const target = event.currentTarget;
  target.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
}

/**
 * Magnetic hover displacement for primary buttons.
 */
export function handleMagneticMove(event: React.MouseEvent<HTMLElement>): void {
  if (prefersReducedMotion()) return;
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  const offsetX = (event.clientX - (rect.left + rect.width / 2)) * 0.18;
  const offsetY = (event.clientY - (rect.top + rect.height / 2)) * 0.18;

  target.style.transform = `translate3d(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px, 0)`;
}

export function handleMagneticLeave(event: React.MouseEvent<HTMLElement>): void {
  event.currentTarget.style.transform = 'translate3d(0px, 0px, 0)';
}
