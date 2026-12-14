import { useEffect, useState } from 'react';
import { Award, ExternalLink, FileCheck2, X } from 'lucide-react';
import { CERTIFICATIONS, type CertificationItem } from '../data/portfolioData';
import { handleCardPointerLeave, handleCardPointerMove } from '../utils/interactiveEffects';

export function CertificationsSection() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="relative z-10 border-t border-[#F5EBDD]/8 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="gsap-reveal max-w-2xl space-y-3">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#FF9A42] uppercase">
            Certifications
          </p>
          <h2
            id="certifications-heading"
            className="font-display text-3xl font-bold tracking-tight text-[#F5EBDD] sm:text-4xl"
          >
            Completed QA, automation, API testing, and Git certifications.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, index) => (
            <article
              key={cert.id}
              onMouseMove={(e) => handleCardPointerMove(e, true)}
              onMouseLeave={handleCardPointerLeave}
              className="gsap-stagger-card spotlight-card group flex flex-col rounded-2xl p-6"
            >
              <div className="relative overflow-hidden rounded-xl border border-[#F5EBDD]/10 bg-gradient-to-br from-[#1D1008] via-[#140B05] to-[#100903] p-5">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 320 150"
                  className="h-auto w-full"
                  fill="none"
                >
                  <rect
                    x="1"
                    y="1"
                    width="318"
                    height="148"
                    rx="10"
                    stroke="rgba(255,154,66,0.22)"
                    strokeWidth="1"
                  />
                  <rect
                    x="10"
                    y="10"
                    width="300"
                    height="130"
                    rx="6"
                    stroke="rgba(245,235,221,0.08)"
                    strokeDasharray="4 4"
                    strokeWidth="1"
                  />
                  <circle
                    cx="268"
                    cy="44"
                    r="18"
                    fill="rgba(255,106,25,0.14)"
                    stroke="#FF9A42"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M262 44L266 48L275 39"
                    stroke="#FF9A42"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <text
                    x="24"
                    y="38"
                    fill="#FF9A42"
                    fontSize="10"
                    fontFamily="Outfit, sans-serif"
                    fontWeight="600"
                    letterSpacing="1.4"
                  >
                    {cert.issuer.toUpperCase()}
                  </text>
                  <text
                    x="24"
                    y="62"
                    fill="#F5EBDD"
                    fontSize="13"
                    fontFamily="Outfit, sans-serif"
                    fontWeight="600"
                  >
                    {cert.title.length > 32 ? `${cert.title.slice(0, 30)}...` : cert.title}
                  </text>
                  <text
                    x="24"
                    y="84"
                    fill="#8D7765"
                    fontSize="10"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Awarded to Muhammad Qasim
                  </text>
                  <line
                    x1="24"
                    y1="112"
                    x2="120"
                    y2="112"
                    stroke="rgba(245,235,221,0.2)"
                    strokeWidth="1"
                  />
                  <text
                    x="24"
                    y="126"
                    fill="#8D7765"
                    fontSize="9"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    CERT-{String(index + 1).padStart(2, '0')}
                  </text>
                </svg>
              </div>

              <div className="mt-5 flex flex-1 flex-col">
                <p className="text-xs font-medium text-[#FF9A42]">{cert.issuer}</p>

                <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-[#F5EBDD]">
                  {cert.title}
                </h3>

                <div className="mt-auto pt-5 flex items-center justify-between border-t border-[#F5EBDD]/8 mt-5">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF9A42] transition-colors hover:text-[#F5EBDD]"
                  >
                    <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Preview Credential</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    aria-label={`Inspect verification link placeholder for ${cert.title}`}
                    className="inline-flex items-center gap-1 text-xs text-[#B8A392] transition-colors hover:text-[#F5EBDD]"
                  >
                    <span>Verify URL</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="glass-surface relative w-full max-w-lg rounded-2xl border border-[#FF9A42]/30 p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF6A19]/30 bg-[#100903]">
                  <Award className="h-5 w-5 text-[#FF9A42]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#FF9A42]">{selectedCert.issuer}</p>
                  <h3
                    id="cert-modal-title"
                    className="font-display text-xl font-bold text-[#F5EBDD]"
                  >
                    {selectedCert.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close credential preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#F5EBDD]/15 bg-[#100903] text-[#F5EBDD] hover:border-[#FF6A19]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 rounded-xl border border-[#F5EBDD]/10 bg-[#100903]/80 p-5 space-y-3">
              <p className="text-xs font-semibold tracking-wider text-[#F5EBDD] uppercase">
                Certificate Asset &amp; Verification Placeholder
              </p>
              <p className="text-sm leading-relaxed text-[#B8A392]">
                Add your issued certificate image and verification URL in{' '}
                <code className="font-mono-spec text-xs text-[#FF9A42]">src/data/portfolioData.ts</code>.
              </p>
              <div className="pt-2 space-y-1.5 text-xs font-mono-spec text-[#8D7765]">
                <p>
                  Asset slot: <span className="text-[#F5EBDD]">{selectedCert.certificateImagePlaceholder}</span>
                </p>
                <p>
                  Verification URL: <span className="text-[#FF9A42]">{selectedCert.verificationUrlPlaceholder}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
