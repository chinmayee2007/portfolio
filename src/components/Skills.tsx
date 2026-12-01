import { PORTFOLIO_PROFILE } from '../data/portfolioData';

export default function Skills() {
  const { programmingLanguages, coreConcepts, interests } = PORTFOLIO_PROFILE;

  return (
    <section id="skills" aria-label="Technical Skills" className="py-20 md:py-28 bg-[#F8F6F0]">
      <div className="max-w-[1140px] mx-auto px-6 md:px-8">
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#96805E] mb-3">
          Skills &amp; Interests
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#292722] mb-12 text-balance">
          Technical <span className="italic font-normal text-[#96805E]">Skills</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Column 1: Programming Languages */}
          <div className="bg-white border border-[#E5DED3] rounded-2xl p-7">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#96805E] pb-4 border-b border-[#E5DED3] mb-5">
              Programming Languages
            </h3>

            <ul className="divide-y divide-[#E5DED3]">
              {programmingLanguages.map((lang) => (
                <li key={lang.name} className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="w-10 h-10 rounded-lg bg-[#F0ECE4] border border-[#E5DED3] flex items-center justify-center font-mono text-xs font-semibold text-[#292722] shrink-0">
                      {lang.code}
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-[#292722]">{lang.name}</div>
                      <div className="text-xs text-[#6A6358]">{lang.level}</div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Core Concepts */}
          <div className="bg-white border border-[#E5DED3] rounded-2xl p-7">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#96805E] pb-4 border-b border-[#E5DED3] mb-5">
              Core Concepts
            </h3>

            <ul className="divide-y divide-[#E5DED3]">
              {coreConcepts.map((concept) => (
                <li key={concept.name} className="py-4 first:pt-0 last:pb-0">
                  <div className="text-sm font-semibold text-[#292722]">{concept.name}</div>
                  <div className="text-xs text-[#6A6358] mt-1">{concept.level}</div>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Areas of Interest */}
          <div className="bg-white border border-[#E5DED3] rounded-2xl p-7">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#96805E] pb-4 border-b border-[#E5DED3] mb-5">
              Areas of Interest
            </h3>

            <ul className="divide-y divide-[#E5DED3]">
              {interests.map((interest, index) => (
                <li key={interest} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                  <span className="text-sm font-medium text-[#292722]">{interest}</span>
                  <span className="font-mono text-xs text-[#8C8477] tabular-nums">
                    0{index + 1}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
