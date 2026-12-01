import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUp, Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

export default function ContactFooter() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showBackTop, setShowBackTop] = useState(false);

  const {
    brand,
    name: ownerName,
    email: ownerEmail,
    linkedinHandle,
    linkedinUrl,
    githubUsername,
    githubUrl,
  } = PORTFOLIO_PROFILE;

  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(ownerEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${ownerEmail}`;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormError('Please fill in your name, email address, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );
    window.location.href = `mailto:${ownerEmail}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const currentYear = new Date().getFullYear();

  return (
    <>
      {/* CONTACT SECTION */}
      <section id="contact" aria-label="Contact" className="no-print py-20 md:py-28 bg-[#F0ECE4]">
        <div className="max-w-[1140px] mx-auto px-6 md:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#96805E] mb-3">
            Get In Touch
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#292722] mb-12 text-balance">
            Let&apos;s <span className="italic font-normal text-[#96805E]">Connect.</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Info & Links */}
            <div className="lg:col-span-5 space-y-6">
              <p className="text-base text-[#6A6358] leading-[1.85]">
                I am always open to new learning opportunities, collaborations, and conversations. Whether you have an internship opportunity, a project idea, or simply want to connect — I would love to hear from you.
              </p>

              <div className="space-y-3">
                {/* Email Row with Copy */}
                <div className="bg-white border border-[#E5DED3] rounded-xl p-4 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${ownerEmail}`}
                    className="flex items-center gap-3.5 min-w-0 group"
                  >
                    <span className="w-10 h-10 rounded-lg bg-[#F0ECE4] border border-[#E5DED3] flex items-center justify-center text-[#96805E] shrink-0 group-hover:bg-[#292722] group-hover:text-white transition-colors">
                      <Mail className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8C8477]">
                        Email
                      </div>
                      <div className="text-sm font-medium text-[#292722] truncate">
                        {ownerEmail}
                      </div>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#E5DED3] text-xs font-medium text-[#6A6358] hover:text-[#292722] hover:border-[#C9BFB0] transition-colors shrink-0 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#16A34A]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* LinkedIn Row */}
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white border border-[#E5DED3] rounded-xl p-4 flex items-center justify-between gap-3 hover:border-[#96805E] transition-colors group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-10 h-10 rounded-lg bg-[#F0ECE4] border border-[#E5DED3] flex items-center justify-center text-[#96805E] shrink-0 group-hover:bg-[#292722] group-hover:text-white transition-colors">
                      <Linkedin className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8C8477]">
                        LinkedIn
                      </div>
                      <div className="text-sm font-medium text-[#292722] truncate">
                        {linkedinHandle}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#8C8477] group-hover:text-[#292722] shrink-0" />
                </a>

                {/* GitHub Row */}
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white border border-[#E5DED3] rounded-xl p-4 flex items-center justify-between gap-3 hover:border-[#96805E] transition-colors group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-10 h-10 rounded-lg bg-[#F0ECE4] border border-[#E5DED3] flex items-center justify-center text-[#96805E] shrink-0 group-hover:bg-[#292722] group-hover:text-white transition-colors">
                      <Github className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8C8477]">
                        GitHub
                      </div>
                      <div className="text-sm font-medium text-[#292722] truncate">
                        github.com/{githubUsername}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#8C8477] group-hover:text-[#292722] shrink-0" />
                </a>
              </div>
            </div>

            {/* Right Interactive Message Composer */}
            <div className="lg:col-span-7 bg-white border border-[#E5DED3] rounded-2xl p-7 sm:p-9">
              {!submitted ? (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-[#292722]">
                      Send a Message
                    </h3>
                    <p className="text-sm text-[#6A6358] mt-1">
                      Fill in your details to compose an email directly to {ownerEmail}.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="cf-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#6A6358] mb-2"
                      >
                        Your Name
                      </label>
                      <input
                        id="cf-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Priya Kumar"
                        required
                        className="w-full px-4 py-3 rounded-xl bg-[#F8F6F0] border border-[#E5DED3] text-sm text-[#292722] placeholder:text-[#8C8477] focus:border-[#96805E] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="cf-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#6A6358] mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        id="cf-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        required
                        className="w-full px-4 py-3 rounded-xl bg-[#F8F6F0] border border-[#E5DED3] text-sm text-[#292722] placeholder:text-[#8C8477] focus:border-[#96805E] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="cf-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#6A6358] mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="cf-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message here…"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-[#F8F6F0] border border-[#E5DED3] text-sm text-[#292722] placeholder:text-[#8C8477] focus:border-[#96805E] focus:outline-none resize-y"
                    />
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3.5 py-2.5"
                    >
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#292722] text-white text-sm font-semibold hover:bg-[#3A3630] transition-colors cursor-pointer"
                  >
                    <span>Compose Email</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <div role="status" className="py-10 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#F0ECE4] border border-[#E5DED3] flex items-center justify-center mx-auto text-[#16A34A]">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-[#292722]">
                    Email Draft Ready
                  </h3>
                  <p className="text-sm text-[#6A6358] max-w-md mx-auto">
                    Your mail client has been opened with your message to {ownerEmail}. You can also copy the email address directly on the left.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="mt-2 inline-flex items-center justify-center px-5 py-2 rounded-full border border-[#C9BFB0] text-xs font-semibold text-[#292722] hover:border-[#292722] cursor-pointer"
                  >
                    Write Another Message
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="no-print bg-[#292722] text-white/70 py-12">
        <div className="max-w-[1140px] mx-auto px-6 md:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div>
              <div className="font-serif text-xl font-bold text-white">{brand}</div>
              <p className="text-xs text-white/50 mt-1">
                CS Engineering Student · Aspiring Software Developer
              </p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/70 hover:text-white hover:border-white/40 transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/70 hover:text-white hover:border-white/40 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${ownerEmail}`}
                aria-label="Email"
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/70 hover:text-white hover:border-white/40 transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-white/50">
            <p>
              Designed &amp; Developed by <strong className="text-white">{ownerName}</strong>
            </p>
            <p className="tabular-nums">&copy; {currentYear} All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* BACK TO TOP BUTTON */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll back to top"
        className={`no-print fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-[#292722] text-white flex items-center justify-center transition-all duration-200 cursor-pointer ${
          showBackTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-4 h-4" />
      </button>
    </>
  );
}
