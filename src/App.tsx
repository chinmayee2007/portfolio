import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutEducation from './components/AboutEducation';
import Skills from './components/Skills';
import ProjectsAndHackathons from './components/ProjectsAndHackathons';
import ResumeSection from './components/ResumeSection';
import GitHubSection from './components/GitHubSection';
import ContactFooter from './components/ContactFooter';

const SECTION_IDS = [
  'home',
  'about',
  'education',
  'skills',
  'projects',
  'hackathons',
  'resume',
  'github',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#292722]">
      <Navbar activeSection={activeSection} />
      <main>
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <AboutEducation />
        <Skills />
        <ProjectsAndHackathons />
        <ResumeSection
          isModalOpen={resumeOpen}
          onOpenModal={() => setResumeOpen(true)}
          onCloseModal={() => setResumeOpen(false)}
        />
        <GitHubSection />
      </main>
      <ContactFooter />
    </div>
  );
}
