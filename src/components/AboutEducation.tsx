import { Building2, Landmark } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

export default function AboutEducation() {
  const { aboutParagraphs, quote, education } = PORTFOLIO_PROFILE;

  return (
    <>
      {/* ABOUT SECTION */}
      <section id="about" aria-label="About Me" className="py-20 md:py-28 bg-[#F8F6F0] border-t border-[#E5DED3]">
        <div className="max-w-[1140px] mx-auto px-6 md:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#96805E] mb-4">
            About Me
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left Sticky Editorial Heading */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#292722] text-balance">
                A developer
                <span className="block italic font-normal text-[#96805E]">
                  in the making.
                </span>
              </h2>

              <blockquote className="mt-8 p-6 rounded-xl bg-[#F0ECE4]/70 border border-[#E5DED3]">
                <p className="font-serif italic text-lg text-[#292722] leading-relaxed">
                  &ldquo;{quote}&rdquo;
                </p>
              </blockquote>
            </div>

            {/* Right Body Narrative */}
            <div className="lg:col-span-7 space-y-5">
              {aboutParagraphs.map((paragraph, idx) => (
                <p key={idx} className="text-base text-[#6A6358] leading-[1.85]">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION SECTION */}
      <section id="education" aria-label="Education" className="py-20 md:py-28 bg-[#F0ECE4]">
        <div className="max-w-[1140px] mx-auto px-6 md:px-8">
          <div className="max-w-3xl mx-auto">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#96805E] mb-3 text-center">
              Education
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#292722] text-center mb-12 text-balance">
              Academic <span className="italic font-normal text-[#96805E]">Background</span>
            </h2>

            <article className="bg-white border border-[#E5DED3] rounded-2xl p-7 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#6A6358] pb-5 border-b border-[#E5DED3]">
                <span className="text-[#96805E] font-semibold uppercase tracking-wider">
                  {education.status}
                </span>
                <span className="font-mono tabular-nums text-[#292722]">
                  {education.period}
                </span>
              </div>

              <div className="mt-6">
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#292722]">
                  {education.degree}
                </h3>
                <p className="text-base font-semibold text-[#96805E] mt-1">
                  {education.branch}
                </p>

                <div className="mt-6 space-y-2.5 text-sm text-[#6A6358]">
                  <p className="flex items-start gap-2.5">
                    <Building2 className="w-4 h-4 text-[#96805E] shrink-0 mt-0.5" />
                    <span>{education.institution}</span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <Landmark className="w-4 h-4 text-[#96805E] shrink-0 mt-0.5" />
                    <span>{education.university}</span>
                  </p>
                </div>

                {/* Unboxed typographic coursework list */}
                <div className="mt-7 pt-5 border-t border-[#E5DED3]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#8C8477] mb-2">
                    Core Coursework
                  </p>
                  <p className="text-sm text-[#292722] leading-relaxed">
                    {education.subjects.join(' · ')}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
