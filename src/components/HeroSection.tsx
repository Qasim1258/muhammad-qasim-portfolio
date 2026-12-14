import { useState } from 'react';
import { ArrowDownRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { handleDownloadCv } from '../utils/downloadCv';
import { handleMagneticLeave, handleMagneticMove } from '../utils/interactiveEffects';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      aria-labelledby="hero-headline"
      className="relative z-10 pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Brand Authority & Typographic Hierarchy */}
          <div className="lg:col-span-7 space-y-7">
            <div className="hero-reveal flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-wide text-[#FF9A42]">
              <span>{PERSONAL_INFO.title}</span>
              <span aria-hidden="true" className="text-[#8D7765]">·</span>
              <span className="text-[#B8A392]">Karsaaz EBS</span>
              <span aria-hidden="true" className="text-[#8D7765]">·</span>
              <span className="text-[#B8A392]">{PERSONAL_INFO.location}</span>
            </div>

            <h1
              id="hero-headline"
              className="hero-headline font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#F5EBDD] sm:text-5xl lg:text-[3.5rem] xl:text-[3.85rem]"
            >
              <span className="hero-line block overflow-hidden">
                <span className="hero-line-inner block">Ensuring Quality.</span>
              </span>
              <span className="hero-line block overflow-hidden">
                <span className="hero-line-inner block bg-gradient-to-r from-[#FF6A19] via-[#FF9A42] to-[#F5EBDD] bg-clip-text text-transparent">
                  Automating Excellence.
                </span>
              </span>
              <span className="hero-line block overflow-hidden">
                <span className="hero-line-inner block">Delivering Reliable Software.</span>
              </span>
            </h1>

            <p className="hero-reveal max-w-2xl text-base leading-relaxed text-[#B8A392] sm:text-lg">
              {PERSONAL_INFO.intro}
            </p>

            {/* Primary & Secondary Action Cluster */}
            <div className="hero-reveal flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href={PERSONAL_INFO.cvPath}
                download={PERSONAL_INFO.cvFileName}
                onClick={handleDownloadCv}
                onMouseMove={handleMagneticMove}
                onMouseLeave={handleMagneticLeave}
                className="btn-amber-primary inline-flex items-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-semibold whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </a>

              <a
                href="#contact"
                onMouseMove={handleMagneticMove}
                onMouseLeave={handleMagneticLeave}
                className="btn-espresso-secondary inline-flex items-center gap-2 rounded-xl px-5 py-3.5 text-sm font-medium whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4 text-[#FF9A42]" aria-hidden="true" />
                <span>Contact Me</span>
                <ArrowDownRight className="h-4 w-4 text-[#8D7765]" aria-hidden="true" />
              </a>

              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Muhammad Qasim LinkedIn Profile"
                className="btn-espresso-secondary inline-flex items-center gap-2 rounded-xl px-4 py-3.5 text-sm font-medium whitespace-nowrap shrink-0"
              >
                <Linkedin className="h-4 w-4 text-[#FF9A42]" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Muhammad Qasim GitHub Profile"
                className="btn-espresso-secondary inline-flex items-center gap-2 rounded-xl px-4 py-3.5 text-sm font-medium whitespace-nowrap shrink-0"
              >
                <Github className="h-4 w-4 text-[#FF9A42]" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right Column: Portrait with Rotating Orbital Rings & Amber Halo */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="hero-portrait-wrap relative flex h-[320px] w-[320px] items-center justify-center sm:h-[400px] sm:w-[400px] xl:h-[440px] xl:w-[440px]">
              {/* Backlighting Radial Orange Glow */}
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-full blur-3xl opacity-50"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255, 106, 25, 0.55) 0%, rgba(255, 154, 66, 0.18) 45%, transparent 72%)',
                }}
              />

              {/* Outer Orbital Ring */}
              <div
                aria-hidden="true"
                className="orbit-ring-cw absolute inset-0 rounded-full border border-[#FF6A19]/25"
              >
                <span className="absolute -top-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#FF9A42] shadow-[0_0_14px_#FF6A19]" />
                <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#FF6A19]/75" />
              </div>

              {/* Inner Counter-Rotating Dashed Ring */}
              <div
                aria-hidden="true"
                className="orbit-ring-ccw absolute inset-5 rounded-full border border-dashed border-[#FF9A42]/30"
              >
                <span className="absolute top-1/2 -right-1 h-2 w-2 -translate-y-1/2 rounded-full bg-[#F5EBDD] shadow-[0_0_10px_rgba(245,235,221,0.7)]" />
              </div>

              {/* Portrait Frame */}
              <div className="relative h-[240px] w-[240px] overflow-hidden rounded-full border border-[#FF9A42]/35 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.9)] sm:h-[306px] sm:w-[306px] xl:h-[340px] xl:w-[340px]">
                {!imgError ? (
                  <img
                    src={PERSONAL_INFO.profileImage}
                    alt="Muhammad Qasim — Software Quality Assurance Engineer"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-[50%_18%]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <span className="font-display text-4xl font-bold text-[#FF9A42]">MQ</span>
                    <span className="mt-2 text-xs text-[#B8A392]">Muhammad Qasim</span>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-[#FF9A42]/20"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
