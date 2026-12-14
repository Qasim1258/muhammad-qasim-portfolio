import {
  Bot,
  ClipboardCheck,
  Code2,
  Database,
  FileText,
  Webhook,
  Workflow,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData';
import { handleCardPointerLeave, handleCardPointerMove } from '../utils/interactiveEffects';

function renderSkillIcon(iconName: SkillCategory['iconName']) {
  const iconClass = 'h-5 w-5 text-[#FF9A42] transition-transform duration-300 group-hover:scale-110';
  switch (iconName) {
    case 'clipboard-check':
      return <ClipboardCheck className={iconClass} aria-hidden="true" />;
    case 'bot':
      return <Bot className={iconClass} aria-hidden="true" />;
    case 'webhook':
      return <Webhook className={iconClass} aria-hidden="true" />;
    case 'code-2':
      return <Code2 className={iconClass} aria-hidden="true" />;
    case 'database':
      return <Database className={iconClass} aria-hidden="true" />;
    case 'file-text':
      return <FileText className={iconClass} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={iconClass} aria-hidden="true" />;
    case 'workflow':
      return <Workflow className={iconClass} aria-hidden="true" />;
  }
}

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative z-10 border-t border-[#F5EBDD]/8 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="gsap-reveal max-w-2xl space-y-3">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#FF9A42] uppercase">
            Technical Skills
          </p>
          <h2
            id="skills-heading"
            className="font-display text-3xl font-bold tracking-tight text-[#F5EBDD] sm:text-4xl"
          >
            QA disciplines, automation frameworks, documentation, and tools.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {SKILL_CATEGORIES.map((category) => (
            <article
              key={category.id}
              onMouseMove={(e) => handleCardPointerMove(e, true)}
              onMouseLeave={handleCardPointerLeave}
              className="gsap-stagger-card spotlight-card group flex flex-col rounded-2xl p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF6A19]/25 bg-[#100903]/80">
                  {renderSkillIcon(category.iconName)}
                </div>
                <span className="font-mono-spec text-xs text-[#8D7765]">
                  {category.skills.length} skills
                </span>
              </div>

              <h3 className="mt-4 font-display text-lg font-semibold text-[#F5EBDD]">
                {category.title}
              </h3>

              <ul
                aria-label={`${category.title} skills`}
                className="mt-4 flex flex-wrap gap-1.5 border-t border-[#F5EBDD]/8 pt-4"
              >
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="skill-item-reveal rounded-md border border-[#F5EBDD]/10 bg-[#100903]/65 px-2.5 py-1 text-xs font-medium text-[#F5EBDD]/90 transition-colors duration-200 group-hover:border-[#FF9A42]/25 hover:border-[#FF6A19]/60 hover:text-[#FF9A42]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
