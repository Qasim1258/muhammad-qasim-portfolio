import { useRef } from 'react';
import { usePortfolioAnimations } from './animations/usePortfolioAnimations';
import { AboutSection } from './components/AboutSection';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { BackToTop } from './components/BackToTop';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PageLoader } from './components/PageLoader';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  usePortfolioAnimations(rootRef);

  return (
    <div
      ref={rootRef}
      className="relative min-h-screen bg-[#100903] text-[#F5EBDD] selection:bg-[#FF6A19]/30 selection:text-[#F5EBDD]"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#FF6A19] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#100903]"
      >
        Skip to main content
      </a>

      <PageLoader />
      <AmbientBackdrop />
      <Navbar />

      <main id="main-content" className="relative z-10">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <CertificationsSection />
        <EducationSection />
        <ContactSection />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
