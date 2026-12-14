import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function usePortfolioAnimations(rootRef: RefObject<HTMLDivElement | null>): void {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // 1. Hero Cinematic Entrance
        const heroTl = gsap.timeline({ delay: 0.35 });

        heroTl
          .from('.hero-line-inner', {
            yPercent: 105,
            opacity: 0,
            duration: 0.85,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform',
          })
          .from(
            '.hero-reveal',
            {
              y: 22,
              opacity: 0,
              duration: 0.7,
              stagger: 0.1,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            '-=0.45'
          )
          .from(
            '.hero-portrait-wrap',
            {
              scale: 0.92,
              opacity: 0,
              duration: 0.9,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            '-=0.65'
          );

        // 2. Subtle Parallax on Hero Portrait
        gsap.to('.hero-portrait-wrap', {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: '#home',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        // 3. Section Header & Narrative Reveals
        gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((el) => {
          gsap.from(el, {
            y: 26,
            opacity: 0,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          });
        });

        // 4. Staggered Card Entrances
        ScrollTrigger.batch('.gsap-stagger-card', {
          start: 'top 87%',
          once: true,
          onEnter: (batch) => {
            gsap.from(batch, {
              y: 28,
              opacity: 0,
              duration: 0.7,
              stagger: 0.09,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            });
          },
        });

        // 5. Individual Skill Tag Reveals
        ScrollTrigger.create({
          trigger: '#skills',
          start: 'top 76%',
          once: true,
          onEnter: () => {
            gsap.from('.skill-item-reveal', {
              y: 10,
              opacity: 0,
              duration: 0.45,
              stagger: 0.02,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
            });
          },
        });

        // 6. Experience Vertical Timeline Drawing & Card Reveals
        const timelineLine = root.querySelector('.timeline-progress-line');
        if (timelineLine) {
          gsap.fromTo(
            timelineLine,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: '.timeline-container',
                start: 'top 78%',
                end: 'bottom 70%',
                scrub: 0.6,
              },
            }
          );
        }

        gsap.utils.toArray<HTMLElement>('.timeline-entry').forEach((entry, idx) => {
          gsap.from(entry, {
            y: 30,
            opacity: 0,
            duration: 0.75,
            delay: idx * 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: entry,
              start: 'top 85%',
              once: true,
            },
          });
        });
      }, root);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [rootRef]);
}
