import { ArrowUpRight, Briefcase, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCE_ROLES } from '../data/portfolioData';
import { handleCardPointerLeave, handleCardPointerMove } from '../utils/interactiveEffects';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative z-10 border-t border-[#F5EBDD]/8 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="gsap-reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#FF9A42] uppercase">
              Professional Experience
            </p>
            <h2
              id="experience-heading"
              className="font-display text-3xl font-bold tracking-tight text-[#F5EBDD] sm:text-4xl"
            >
              Career progression from SQA Intern to full-time SQA Engineer.
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-[#B8A392]">
            <Briefcase className="h-4 w-4 text-[#FF9A42]" aria-hidden="true" />
            <span>Karsaaz EBS</span>
            <span aria-hidden="true" className="text-[#8D7765]">·</span>
            <span>Internship to Full-Time Promotion</span>
          </div>
        </div>

        {/* Vertical Animated Timeline */}
        <div className="timeline-container relative mt-14 pl-7 sm:pl-12">
          {/* Static Track */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-2.5 w-px bg-[#F5EBDD]/12 sm:left-4"
          />
          {/* GSAP Animated Glowing Line */}
          <div
            aria-hidden="true"
            className="timeline-progress-line absolute top-3 bottom-3 left-2.5 w-[2px] origin-top bg-gradient-to-b from-[#FF6A19] via-[#FF9A42] to-[#FF6A19]/30 shadow-[0_0_16px_rgba(255,106,25,0.65)] sm:left-4"
          />

          <div className="space-y-10">
            {EXPERIENCE_ROLES.map((item, idx) => (
              <div key={item.id} className="timeline-entry relative">
                {/* Glowing Timeline Node */}
                <span
                  aria-hidden="true"
                  className={`timeline-node absolute -left-[25px] top-7 flex h-4 w-4 items-center justify-center rounded-full border sm:-left-[39px] ${
                    idx === 0
                      ? 'border-[#FF9A42] bg-[#FF6A19] shadow-[0_0_18px_rgba(255,106,25,0.85)]'
                      : 'border-[#FF9A42]/70 bg-[#1D1008] shadow-[0_0_12px_rgba(255,154,66,0.45)]'
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F5EBDD]" />
                </span>

                <article
                  onMouseMove={(e) => handleCardPointerMove(e, false)}
                  onMouseLeave={handleCardPointerLeave}
                  className="spotlight-card rounded-2xl p-6 sm:p-8"
                >
                  <div className="flex flex-col gap-4 border-b border-[#F5EBDD]/8 pb-6 sm:flex-row sm:items-start sm:justify-between">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#FF9A42]">
                        <span>{item.progressionBadge}</span>
                        {idx === 0 && (
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </div>

                      <h3 className="font-display text-2xl font-bold text-[#F5EBDD]">
                        {item.role} <span className="text-[#8D7765] font-normal">—</span>{' '}
                        <span className="text-[#FF9A42]">{item.company}</span>
                      </h3>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#B8A392]">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-[#8D7765]" aria-hidden="true" />
                          {item.location}
                        </span>
                        <span aria-hidden="true" className="text-[#8D7765]">·</span>
                        <span>{item.employmentType}</span>
                        <span aria-hidden="true" className="text-[#8D7765]">·</span>
                        <span className="font-mono-spec text-[#F5EBDD]">{item.period}</span>
                      </div>
                    </div>
                  </div>

                  <ul className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
                    {item.responsibilities.map((resp) => (
                      <li
                        key={resp}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#F5EBDD]/90"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6A19]"
                          aria-hidden="true"
                        />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
