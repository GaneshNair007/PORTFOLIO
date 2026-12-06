import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import Navbar from './components/ui/Navbar';
import KineticCursor from './components/ui/KineticCursor';
import CommandPalette from './components/ui/CommandPalette';
import StartingGridHero from './components/sections/StartingGridHero';
import CircuitCheckpoints from './components/sections/CircuitCheckpoints';
import GarageSection from './components/sections/GarageSection';
import PodiumSection from './components/sections/PodiumSection';
import CertificatesSection from './components/sections/CertificatesSection';
import SkillsAndArchive from './components/sections/SkillsAndArchive';
import HelmetRevealSection from './components/sections/HelmetRevealSection';
import FinishLineSection from './components/sections/FinishLineSection';
import ProjectModal from './components/ui/ProjectModal';
import ResumeModal from './components/ui/ResumeModal';
import type { ProjectEntry } from './data/projects';

export default function App() {
  const [scrollPct, setScrollPct] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'paper');
  }, []);

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => window.removeEventListener('keydown', onGlobalKey);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis: Lenis | null = null;
    let rafId = 0;

    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.05,
        smoothWheel: true,
      });

      const raf = (time: number) => {
        lenis?.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    }

    const updateScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      setScrollPct(Math.min(Math.max(window.scrollY / maxScroll, 0), 1));
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      lenis?.destroy();
      window.removeEventListener('scroll', updateScroll);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <KineticCursor enabled />

      <Navbar
        onOpenCommand={() => setCommandOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
        scrollPct={scrollPct}
      />

      <main className="relative z-10">
        <StartingGridHero
          onOpenCommand={() => setCommandOpen(true)}
        />
        <CircuitCheckpoints
          onSelectProject={setSelectedProject}
        />
        <GarageSection />
        <PodiumSection />
        <CertificatesSection />
        <SkillsAndArchive onSelectProject={setSelectedProject} />
        <HelmetRevealSection />
        <FinishLineSection onOpenResume={() => setResumeOpen(true)} />
      </main>

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectProject={setSelectedProject}
        onOpenResume={() => setResumeOpen(true)}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
