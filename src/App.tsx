import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { Palette, Sparkles, Pause, Play, Eye } from 'lucide-react';
import Navbar from './components/ui/Navbar';
import KineticCursor from './components/ui/KineticCursor';
import HeroFallback2D from './components/three/HeroFallback2D';
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import FeaturedProjects from './components/sections/FeaturedProjects';
import ArchiveSection from './components/sections/ArchiveSection';
import GsocAndContact from './components/sections/GsocAndContact';
import ProjectModal from './components/ui/ProjectModal';
import ResumeModal from './components/ui/ResumeModal';
import type { ShaderTheme } from './components/three/Scene3D';
import type { ProjectEntry } from './data/portfolioData';

const Scene3D = lazy(() => import('./components/three/Scene3D'));

const THEMES: ShaderTheme[] = ['cyber', 'quantum', 'emerald', 'solar'];

export default function App() {
  const [enable3D, setEnable3D] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.innerWidth >= 768;
    return isDesktop && !reduced;
  });

  const [theme, setTheme] = useState<ShaderTheme>('cyber');
  const [wireframe, setWireframe] = useState(false);
  const [calmMode, setCalmMode] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  const scrollProgressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis: Lenis | null = null;
    let rafId = 0;

    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.15,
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

  const cycleTheme = () => {
    setTheme((prev) => THEMES[(THEMES.indexOf(prev) + 1) % THEMES.length]);
  };

  return (
    <div className="relative min-h-screen bg-[#04060d] text-slate-100">
      <KineticCursor enabled={enable3D && !calmMode} />

      {enable3D ? (
        <Suspense fallback={<HeroFallback2D />}>
          <Scene3D
            scrollProgressRef={scrollProgressRef}
            pointerRef={pointerRef}
            theme={theme}
            wireframe={wireframe}
            calmMode={calmMode}
          />
        </Suspense>
      ) : (
        <HeroFallback2D />
      )}

      <Navbar
        enable3D={enable3D}
        onToggle3D={() => setEnable3D((v) => !v)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main className="relative z-10">
        <HeroSection onOpenResume={() => setResumeOpen(true)} />
        <AboutSection />
        <FeaturedProjects onSelectProject={setSelectedProject} />
        <ArchiveSection onSelectProject={setSelectedProject} />
        <GsocAndContact />
      </main>

      {/* Interactive 3D HUD Dock */}
      {enable3D && (
        <div className="no-print fixed right-5 bottom-5 z-40 hidden md:flex items-center gap-1.5 rounded-2xl border border-slate-700/70 bg-slate-950/80 p-1.5 backdrop-blur-xl shadow-2xl">
          <button
            type="button"
            onClick={cycleTheme}
            title="Cycle 3D shader palette"
            className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono-tech text-[11px] text-slate-200 hover:bg-white/10 hover:text-cyan-300 cursor-pointer"
          >
            <Palette className="h-3.5 w-3.5 text-cyan-400" />
            <span className="capitalize">{theme}</span>
          </button>

          <button
            type="button"
            onClick={() => setWireframe((w) => !w)}
            title="Toggle X-Ray wireframe shader"
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono-tech text-[11px] cursor-pointer ${
              wireframe
                ? 'bg-cyan-400/20 text-cyan-200'
                : 'text-slate-300 hover:bg-white/10'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            <span>X-Ray</span>
          </button>

          <button
            type="button"
            onClick={() => setCalmMode((c) => !c)}
            title="Toggle calm motion"
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono-tech text-[11px] cursor-pointer ${
              calmMode
                ? 'bg-violet-400/20 text-violet-200'
                : 'text-slate-300 hover:bg-white/10'
            }`}
          >
            {calmMode ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            <span>{calmMode ? 'Resume' : 'Calm'}</span>
          </button>

          <span className="hidden xl:inline-flex items-center gap-1 px-2 font-mono-tech text-[10px] text-slate-500">
            <Sparkles className="h-3 w-3 text-cyan-400" />
            WebGL
          </span>
        </div>
      )}

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
