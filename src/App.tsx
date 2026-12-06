import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import Navbar from './components/ui/Navbar';
import KineticCursor from './components/ui/KineticCursor';
import CommandPalette from './components/ui/CommandPalette';
import HeroFallback2D from './components/three/HeroFallback2D';
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import FeaturedProjects from './components/sections/FeaturedProjects';
import ArchiveSection from './components/sections/ArchiveSection';
import GsocAndContact from './components/sections/GsocAndContact';
import ProjectModal from './components/ui/ProjectModal';
import ResumeModal from './components/ui/ResumeModal';
import type { SculptureMode } from './components/three/Scene3D';
import type { ProjectEntry } from './data/portfolioData';

const Scene3D = lazy(() => import('./components/three/Scene3D'));

const SCULPTURE_MODES: SculptureMode[] = ['ferrofluid', 'wireframe', 'monolith'];

export default function App() {
  const [enable3D, setEnable3D] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.innerWidth >= 768;
    return isDesktop && !reduced;
  });

  const [isLightTheme, setIsLightTheme] = useState(false);
  const [sculptureMode, setSculptureMode] = useState<SculptureMode>('ferrofluid');
  const [calmMode, setCalmMode] = useState(false);
  const [activeAccentHex, setActiveAccentHex] = useState('#ff4d29');
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  const scrollProgressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isLightTheme ? 'paper' : 'obsidian');
  }, [isLightTheme]);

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
      scrollProgressRef.current = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerRef.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      lenis?.destroy();
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  const cycleSculpture = () => {
    setSculptureMode((prev) => SCULPTURE_MODES[(SCULPTURE_MODES.indexOf(prev) + 1) % SCULPTURE_MODES.length]);
  };

  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <KineticCursor enabled={enable3D && !calmMode} />

      {enable3D ? (
        <Suspense fallback={<HeroFallback2D />}>
          <Scene3D
            scrollProgressRef={scrollProgressRef}
            pointerRef={pointerRef}
            sculptureMode={sculptureMode}
            isLightTheme={isLightTheme}
            calmMode={calmMode}
            activeAccentHex={isLightTheme && activeAccentHex === '#ff4d29' ? '#d93817' : activeAccentHex}
          />
        </Suspense>
      ) : (
        <HeroFallback2D />
      )}

      <Navbar
        enable3D={enable3D}
        onToggle3D={() => setEnable3D((v) => !v)}
        isLightTheme={isLightTheme}
        onToggleTheme={() => setIsLightTheme((t) => !t)}
        onOpenCommand={() => setCommandOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main className="relative z-10">
        <HeroSection onOpenCommand={() => setCommandOpen(true)} />
        <FeaturedProjects
          onSelectProject={setSelectedProject}
          onHoverAccent={setActiveAccentHex}
        />
        <AboutSection />
        <ArchiveSection onSelectProject={setSelectedProject} />
        <GsocAndContact />
      </main>

      {/* Compact single-corner WebGL sculpture controls */}
      {enable3D && (
        <div className="no-print fixed right-5 bottom-5 z-40 hidden md:flex items-center border border-[var(--border)] bg-[var(--surface)]/95 rounded-sm divide-x divide-[var(--border)]">
          <button
            type="button"
            onClick={cycleSculpture}
            className="px-3 py-1.5 font-mono-tech text-[11px] text-[var(--ink)] hover:text-[var(--accent)] capitalize cursor-pointer"
          >
            {sculptureMode}
          </button>
          <button
            type="button"
            onClick={() => setCalmMode((c) => !c)}
            className="px-3 py-1.5 font-mono-tech text-[11px] text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
          >
            {calmMode ? 'Resume' : 'Calm'}
          </button>
        </div>
      )}

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectProject={setSelectedProject}
        onOpenResume={() => setResumeOpen(true)}
        enable3D={enable3D}
        onToggle3D={() => setEnable3D((v) => !v)}
        isLightTheme={isLightTheme}
        onToggleTheme={() => setIsLightTheme((t) => !t)}
        sculptureMode={sculptureMode}
        onCycleSculpture={cycleSculpture}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
