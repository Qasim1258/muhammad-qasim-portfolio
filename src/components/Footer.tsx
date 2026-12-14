import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-[#F5EBDD]/8 bg-[#100903]/95 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1.5">
            <a
              href="#home"
              className="font-display text-lg font-semibold tracking-tight text-[#F5EBDD] hover:text-[#FF9A42]"
            >
              {PERSONAL_INFO.name}
            </a>
            <p className="text-xs text-[#8D7765]">
              {PERSONAL_INFO.title} · {PERSONAL_INFO.location}
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="text-xs text-[#B8A392] transition-colors hover:text-[#FF9A42]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-[#F5EBDD]/8 pt-6 text-xs text-[#8D7765] sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {PERSONAL_INFO.name}. All rights reserved.</p>
          <p>
            <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-[#F5EBDD]">
              {PERSONAL_INFO.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
