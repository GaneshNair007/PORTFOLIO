import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import Navbar from './components/ui/Navbar';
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

export default function App() {
  const [enable3D, setEnable3D] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return window.innerWidth >= 768 && !reduced;
  });
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const prefersReducedMotion = typeof window !== 'undefined'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scrollProgressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const theme: ShaderTheme = 'solar';

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      scrollProgressRef.current = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    };
    const onPointerMove = (event: PointerEvent) => {
      pointerRef.current.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerRef.current.y = -(event.clientY / window.innerHeight - 0.5) * 2;
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <div className="site-shell relative min-h-screen overflow-hidden bg-forest text-paper">
      <div className="grain-layer" aria-hidden="true" />
      {enable3D ? (
        <Suspense fallback={<HeroFallback2D />}>
          <Scene3D
            scrollProgressRef={scrollProgressRef}
            pointerRef={pointerRef}
            theme={theme}
            wireframe={false}
            calmMode={prefersReducedMotion}
          />
        </Suspense>
      ) : (
        <HeroFallback2D />
      )}

      <Navbar
        enable3D={enable3D}
        onToggle3D={() => setEnable3D((value) => !value)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main className="relative z-10">
        <HeroSection onOpenResume={() => setResumeOpen(true)} />
        <AboutSection />
        <FeaturedProjects onSelectProject={setSelectedProject} />
        <ArchiveSection onSelectProject={setSelectedProject} />
        <GsocAndContact />
      </main>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
