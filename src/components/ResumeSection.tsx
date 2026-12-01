import { useEffect } from 'react';
import { Eye, Printer, X } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

interface ResumeSectionProps {
  isModalOpen: boolean;
  onOpenModal: () => void;
  onCloseModal: () => void;
}

export default function ResumeSection({
  isModalOpen,
  onOpenModal,
  onCloseModal,
}: ResumeSectionProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isModalOpen) onCloseModal();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isModalOpen, onCloseModal]);

  const handlePrintPdf = () => {
    if (!isModalOpen) {
      onOpenModal();
      setTimeout(() => window.print(), 150);
    } else {
      window.print();
    }
  };

  const {
    name,
    email,
    githubUrl,
    linkedinUrl,
    education,
    programmingLanguages,
    coreConcepts,
    interests,
    projects,
    hackathon,
  } = PORTFOLIO_PROFILE;

  return (
    <>
      <section id="resume" aria-label="Resume" className="no-print py-20 md:py-28 bg-[#F0ECE4]">
        <div className="max-w-[1140px] mx-auto px-6 md:px-8">
          <div className="max-w-4xl mx-auto">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#96805E] mb-3">
              Resume
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#292722] mb-12 text-balance">
              Explore My <span className="italic font-normal text-[#96805E]">Resume</span>
            </h2>

            <div className="bg-white border border-[#E5DED3] rounded-2xl p-7 sm:p-12 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
              {/* Architectural Mini Resume Sheet Preview */}
              <div className="md:col-span-4 flex justify-center">
                <button
                  type="button"
                  onClick={onOpenModal}
                  aria-label="Open full resume preview"
                  className="w-52 bg-[#F8F6F0] border border-[#C9BFB0] rounded-xl p-5 text-left hover:-translate-y-1 transition-transform duration-200 cursor-pointer"
                >
                  <div className="pb-3 border-b border-[#E5DED3] mb-3">
                    <div className="font-serif text-sm font-bold text-[#292722]">{name}</div>
                    <div className="text-[11px] text-[#6A6358] mt-0.5">
                      CSE Student · PESITM · VTU
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-[#96805E] mb-1">
                        Education
                      </div>
                      <div className="h-1.5 w-11/12 bg-[#E5DED3] rounded-xs mb-1" />
                      <div className="h-1.5 w-8/12 bg-[#E5DED3] rounded-xs" />
                    </div>
                    <div>
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-[#96805E] mb-1">
                        Skills
                      </div>
                      <div className="h-1.5 w-10/12 bg-[#E5DED3] rounded-xs mb-1" />
                      <div className="h-1.5 w-7/12 bg-[#E5DED3] rounded-xs" />
                    </div>
                    <div>
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-[#96805E] mb-1">
                        Projects
                      </div>
                      <div className="h-1.5 w-full bg-[#E5DED3] rounded-xs mb-1" />
                      <div className="h-1.5 w-9/12 bg-[#E5DED3] rounded-xs" />
                    </div>
                  </div>
                </button>
              </div>

              {/* Resume Summary & Actions */}
              <div className="md:col-span-8">
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#292722] mb-1.5">
                  {name}
                </h3>
                <p className="text-sm font-medium text-[#6A6358] mb-5">
                  Computer Science &amp; Engineering Student · PES Institute of Technology &amp; Management · VTU
                </p>
                <p className="text-sm sm:text-base text-[#6A6358] leading-relaxed mb-7">
                  My resume covers my academic background, technical skills, hands-on projects, and hackathon experience — a complete picture of my profile as an aspiring software developer.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={onOpenModal}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#292722] text-white text-xs font-semibold hover:bg-[#3A3630] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    <span>View Resume</span>
                  </button>
                  <button
                    type="button"
                    onClick={handlePrintPdf}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#C9BFB0] text-[#292722] text-xs font-semibold hover:border-[#292722] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Printer className="w-4 h-4 text-[#96805E]" />
                    <span>Print / Save PDF</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRINT-READY INTERACTIVE RESUME MODAL */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#292722]/65 backdrop-blur-xs print:static print:p-0 print:bg-white"
          onClick={onCloseModal}
        >
          <div
            className="bg-white border border-[#E5DED3] rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-10 relative print:border-none print:max-h-none print:overflow-visible print:p-0"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Toolbar */}
            <div className="no-print flex items-center justify-between gap-4 pb-5 mb-6 border-b border-[#E5DED3]">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#96805E]">
                Resume Preview
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#292722] text-white text-xs font-semibold hover:bg-[#3A3630] transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onCloseModal}
                  aria-label="Close resume preview"
                  className="w-9 h-9 rounded-full border border-[#E5DED3] flex items-center justify-center text-[#292722] hover:bg-[#F0ECE4] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Formatted Resume Document */}
            <div className="space-y-6 text-[#292722]">
              <div className="pb-4 border-b border-[#E5DED3]">
                <h2 id="resume-modal-title" className="font-serif text-3xl font-bold">
                  {name}
                </h2>
                <p className="text-sm text-[#6A6358] mt-1">
                  Computer Science &amp; Engineering Student · PESITM, Shivamogga (VTU)
                </p>
                <p className="text-xs text-[#6A6358] mt-2 font-mono">
                  {email} · {githubUrl.replace('https://', '')} · {linkedinUrl.replace('https://', '')}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#96805E] mb-2">
                  Education
                </h3>
                <div className="flex flex-wrap justify-between gap-2 text-sm font-semibold">
                  <span>
                    {education.degree} in {education.branch}
                  </span>
                  <span className="font-mono text-xs text-[#6A6358]">{education.period}</span>
                </div>
                <p className="text-xs text-[#6A6358] mt-0.5">
                  {education.institution} ({education.university})
                </p>
                <p className="text-xs text-[#6A6358] mt-1.5">
                  Coursework: {education.subjects.join(', ')}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#96805E] mb-2">
                  Technical Skills &amp; Interests
                </h3>
                <p className="text-xs text-[#292722] leading-relaxed">
                  <strong>Languages:</strong>{' '}
                  {programmingLanguages.map((l) => `${l.name} (${l.level})`).join(', ')}
                </p>
                <p className="text-xs text-[#292722] leading-relaxed mt-1">
                  <strong>Core Concepts:</strong>{' '}
                  {coreConcepts.map((c) => `${c.name} (${c.level})`).join(', ')}
                </p>
                <p className="text-xs text-[#292722] leading-relaxed mt-1">
                  <strong>Areas of Interest:</strong> {interests.join(', ')}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#96805E] mb-2">
                  Projects
                </h3>
                <div className="space-y-3">
                  {projects.map((p) => (
                    <div key={p.id}>
                      <div className="flex flex-wrap justify-between gap-2 text-sm font-semibold">
                        <span>{p.title}</span>
                        <span className="text-xs font-normal text-[#6A6358]">
                          {p.categoryLabel}
                        </span>
                      </div>
                      <p className="text-xs text-[#6A6358] mt-1 leading-relaxed">{p.summary}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#96805E] mb-2">
                  Hackathons &amp; Extracurriculars
                </h3>
                <div className="text-sm font-semibold">
                  {hackathon.title} — {hackathon.role}
                </div>
                <p className="text-xs text-[#6A6358] mt-1 leading-relaxed">
                  {hackathon.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
