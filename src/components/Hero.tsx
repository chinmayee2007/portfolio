import { useState } from 'react';
import { ArrowDown, ArrowUpRight, FileText, Github, Linkedin } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export default function Hero({ onOpenResume }: HeroProps) {
  const [imgError, setImgError] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 bg-[#F8F6F0]"
    >
      <div className="max-w-[1140px] mx-auto px-6 md:px-8">
        {/* Main 2-column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Editorial Typography & Actions */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] uppercase text-[#96805E] mb-5">
              <span aria-hidden="true" className="w-6 h-px bg-[#96805E]" />
              <span>{PORTFOLIO_PROFILE.eyebrow}</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[4.25rem] font-bold leading-[1.06] tracking-tight text-[#292722] mb-6 text-balance">
              {PORTFOLIO_PROFILE.headlinePrimary}
              <span className="block italic font-normal text-[#96805E] mt-1">
                {PORTFOLIO_PROFILE.headlineItalic}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#6A6358] leading-relaxed max-w-xl mb-8">
              {PORTFOLIO_PROFILE.heroDescription}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              <button
                type="button"
                onClick={() => scrollTo('#projects')}
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#292722] text-white text-sm font-semibold hover:bg-[#3A3630] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore My Work
              </button>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-[#C9BFB0] text-[#292722] text-sm font-semibold hover:border-[#292722] hover:bg-[#F0ECE4]/60 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[#96805E]" />
                View Resume
              </button>
            </div>

            {/* Clean Social & Availability Metadata Line */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-6 border-t border-[#E5DED3] text-sm">
              <a
                href={PORTFOLIO_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium text-[#292722] hover:text-[#96805E] transition-colors whitespace-nowrap shrink-0"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#8C8477]" />
              </a>
              <span aria-hidden="true" className="text-[#C9BFB0]">·</span>
              <a
                href={PORTFOLIO_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium text-[#292722] hover:text-[#96805E] transition-colors whitespace-nowrap shrink-0"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#8C8477]" />
              </a>
              <span aria-hidden="true" className="text-[#C9BFB0] hidden sm:inline">·</span>
              <span className="text-xs font-medium text-[#6A6358]">
                {PORTFOLIO_PROFILE.availabilityText}
              </span>
            </div>
          </div>

          {/* Right Column: Portrait Image */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col items-center lg:items-end">
            <div className="w-full max-w-[360px] lg:max-w-[400px] aspect-[3/4] rounded-2xl border border-[#C9BFB0] bg-[#F0ECE4] overflow-hidden relative">
              {!imgError ? (
                <img
                  src={PORTFOLIO_PROFILE.profileImage}
                  alt={PORTFOLIO_PROFILE.profileAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-[center_15%] block"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F0ECE4] to-[#E5DED3]">
                  <span className="font-serif text-4xl font-bold text-[#96805E] mb-2">
                    CH
                  </span>
                  <p className="text-sm font-medium text-[#292722]">
                    {PORTFOLIO_PROFILE.name}
                  </p>
                  <p className="text-xs text-[#6A6358] mt-1">
                    Computer Science &amp; Engineering
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Academic Key Facts Strip Below Hero Split */}
        <div className="mt-14 md:mt-20 pt-8 border-t border-[#E5DED3] grid grid-cols-2 lg:grid-cols-4 gap-8">
          {PORTFOLIO_PROFILE.keyFacts.map((fact) => (
            <div key={fact.label}>
              <div className="font-serif text-xl sm:text-2xl font-bold text-[#292722] tabular-nums">
                {fact.value}
              </div>
              <div className="text-xs sm:text-sm text-[#6A6358] mt-1">
                {fact.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 hidden md:flex justify-center">
          <button
            type="button"
            onClick={() => scrollTo('#about')}
            aria-label="Scroll to About section"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.15em] uppercase text-[#8C8477] hover:text-[#292722] transition-colors cursor-pointer"
          >
            <span>Scroll</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
