import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import Navbar from './components/ui/Navbar';
import KineticCursor from './components/ui/KineticCursor';
import CommandPalette from './components/ui/CommandPalette';
import HeroFallback2D from './components/three/HeroFallback2D';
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

const F1CircuitScene = lazy(() => import('./components/experience/F1CircuitScene'));

export default function App() {
  const [enable3D, setEnable3D] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.innerWidth >= 768;
    return isDesktop && !reduced;
  });

  const [isLightTheme, setIsLightTheme] = useState(false);
  const [calmMode, setCalmMode] = useState(false);
  const [activeAccentHex, setActiveAccentHex] = useState('#ff4d29');
  const [scrollPct, setScrollPct] = useState(0);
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
      const pct = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      scrollProgressRef.current = pct;
      setScrollPct(pct);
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

  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <KineticCursor enabled={enable3D && !calmMode} />

      {enable3D ? (
        <Suspense fallback={<HeroFallback2D />}>
          <F1CircuitScene
            scrollProgressRef={scrollProgressRef}
            pointerRef={pointerRef}
            isLightTheme={isLightTheme}
            calmMode={calmMode}
            activeAccentHex={activeAccentHex}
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
        scrollPct={scrollPct}
      />

      <main className="relative z-10">
        <StartingGridHero
          enable3D={enable3D}
          onToggle3D={() => setEnable3D((v) => !v)}
          onOpenCommand={() => setCommandOpen(true)}
        />
        <CircuitCheckpoints
          onSelectProject={setSelectedProject}
          onActiveAccent={setActiveAccentHex}
        />
        <GarageSection />
        <PodiumSection />
        <CertificatesSection />
        <SkillsAndArchive onSelectProject={setSelectedProject} />
        <HelmetRevealSection />
        <FinishLineSection onOpenResume={() => setResumeOpen(true)} />
      </main>

      {enable3D && (
        <div className="no-print fixed right-5 bottom-5 z-40 hidden md:flex items-center border border-[var(--border)] bg-[var(--surface)]/95 rounded-sm divide-x divide-[var(--border)]">
          <span className="px-3 py-1.5 font-mono-tech text-[11px] text-[var(--ink)]">
            F1 Lap {Math.min(Math.round((scrollPct / 0.56) * 100), 100)}%
          </span>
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
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
