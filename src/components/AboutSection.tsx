import { PERSONAL_INFO, QA_PILLARS } from '../data/portfolioData';
import { handleCardPointerLeave, handleCardPointerMove } from '../utils/interactiveEffects';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative z-10 border-t border-[#F5EBDD]/8 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Narrative Column */}
          <div className="gsap-reveal lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#FF9A42] uppercase">
                Professional Summary
              </p>
              <h2
                id="about-heading"
                className="font-display text-3xl font-bold tracking-tight text-[#F5EBDD] sm:text-4xl"
              >
                Quality engineering built on structured testing, automation, and developer collaboration.
              </h2>
            </div>

            <p className="text-base leading-relaxed text-[#B8A392]">
              {PERSONAL_INFO.aboutSummary}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#8D7765]">
              <span>{PERSONAL_INFO.location}</span>
              <span aria-hidden="true">·</span>
              <span>Karsaaz EBS</span>
            </div>
          </div>

          {/* Structured Practice Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {QA_PILLARS.map((pillar) => (
              <article
                key={pillar.index}
                onMouseMove={(e) => handleCardPointerMove(e, true)}
                onMouseLeave={handleCardPointerLeave}
                className="gsap-stagger-card spotlight-card rounded-2xl p-6 sm:p-7"
              >
                <span className="font-mono-spec text-xs font-medium text-[#FF9A42]">
                  {pillar.index}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-[#F5EBDD]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#B8A392]">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
