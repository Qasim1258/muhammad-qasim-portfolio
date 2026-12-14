import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { handleCardPointerLeave, handleCardPointerMove } from '../utils/interactiveEffects';

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative z-10 border-t border-[#F5EBDD]/8 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="gsap-reveal lg:col-span-5 space-y-3">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#FF9A42] uppercase">
              Education
            </p>
            <h2
              id="education-heading"
              className="font-display text-3xl font-bold tracking-tight text-[#F5EBDD] sm:text-4xl"
            >
              Academic qualification in Computer Science.
            </h2>
          </div>

          <div className="lg:col-span-7">
            <article
              onMouseMove={(e) => handleCardPointerMove(e, true)}
              onMouseLeave={handleCardPointerLeave}
              className="gsap-stagger-card spotlight-card rounded-2xl p-6 sm:p-8"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#FF6A19]/30 bg-[#100903]">
                  <GraduationCap className="h-6 w-6 text-[#FF9A42]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#F5EBDD] sm:text-2xl">
                    {EDUCATION.degree}
                  </h3>
                  <p className="mt-1 text-base font-medium text-[#FF9A42]">
                    {EDUCATION.institution}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#F5EBDD]/8 pt-4 text-xs text-[#B8A392]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#FF9A42]" aria-hidden="true" />
                  {EDUCATION.location}
                </span>
                <span aria-hidden="true" className="text-[#8D7765]">·</span>
                <span className="inline-flex items-center gap-1.5 font-mono-spec text-[#F5EBDD]">
                  <Calendar className="h-3.5 w-3.5 text-[#FF9A42]" aria-hidden="true" />
                  {EDUCATION.graduationDate}
                </span>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
