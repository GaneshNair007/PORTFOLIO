import { useRef, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { PERSONAL } from '../../data/personal';

type LensPoint = { x: number; y: number } | null;

export default function HelmetRevealSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [lensPoint, setLensPoint] = useState<LensPoint>(null);
  const [showFacePlaceholder, setShowFacePlaceholder] = useState(false);

  const updateLens = (clientX: number, clientY: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    const bounds = stage.getBoundingClientRect();
    setLensPoint({ x: clientX - bounds.left, y: clientY - bounds.top });
  };

  const radius = 92;
  const revealStyle = showFacePlaceholder
    ? { clipPath: 'inset(0)' }
    : lensPoint
      ? { clipPath: `circle(${radius}px at ${lensPoint.x}px ${lensPoint.y}px)` }
      : { clipPath: 'circle(0 at 50% 50%)' };

  return (
    <section id="about" className="helmet-section relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 border-t border-white/20 pt-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="section-kicker">02 · Off track · the person behind the work</p>
            <h2 className="section-heading mt-5">Beyond the <em>finish line.</em></h2>
            <div className="mt-8 space-y-4 text-sm leading-relaxed text-[#e0e2d8] sm:text-base">
              {PERSONAL.story.map((paragraph, index) => (
                <p key={index} className={index === 0 ? 'text-[#f1efe4]' : ''}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 grid gap-x-8 border-y border-white/20 py-5 sm:grid-cols-2">
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.13em] text-[#c3d94b]">Education</p>
                <p className="mt-2 text-sm font-semibold text-[#f1efe4]">{PERSONAL.institution}</p>
                <p className="mt-1 text-xs text-[#c1c8b6]">B.Tech AI &amp; ML · {PERSONAL.degreeWindow}</p>
              </div>
              <div className="mt-5 sm:mt-0">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.13em] text-[#c3d94b]">Community</p>
                <p className="mt-2 text-sm font-semibold text-[#f1efe4]">AIML Coordinator, GDSC SIT</p>
                <p className="mt-1 text-xs text-[#c1c8b6]">Student community role · 2026 to present</p>
              </div>
            </div>

            <figure className="mt-7">
              <div className="aspect-[1.45] overflow-hidden bg-[#394337]">
                <img
                  src={PERSONAL.media.codexPhotoPath}
                  alt="Ganesh Nair at the Build With Codex workshop"
                  loading="lazy"
                  className="h-full w-full object-cover object-[50%_55%]"
                />
              </div>
              <figcaption className="mt-2 flex justify-between gap-3 font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#c1c8b6]">
                <span>Build With Codex · selected participant</span>
                <span>{PERSONAL.location}</span>
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-7 lg:pt-10">
            <div className="mb-5 flex items-end justify-between gap-5">
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.13em] text-[#c3d94b]">Signature interaction</p>
                <h3 className="mt-2 font-display text-3xl font-semibold uppercase leading-[0.9] text-[#f1efe4] sm:text-5xl">The helmet reveal</h3>
              </div>
              <span className="hidden text-right font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[#c1c8b6] sm:block">Image pair<br />pending</span>
            </div>

            <div
              ref={stageRef}
              className="helmet-stage"
              role="group"
              onPointerMove={(event) => updateLens(event.clientX, event.clientY)}
              onPointerLeave={() => setLensPoint(null)}
              onTouchMove={(event) => {
                const touch = event.touches[0];
                if (touch) updateLens(touch.clientX, touch.clientY);
              }}
              data-cursor="LENS"
              aria-label="Interactive placeholder for the future helmet-to-face reveal"
            >
              <div className="helmet-placeholder">
                <div>
                  <strong>Helmet<br />photograph</strong>
                  <span>Default layer · image not supplied</span>
                </div>
              </div>
              <div className="helmet-reveal-overlay" style={revealStyle} aria-hidden="true">
                <div className="helmet-placeholder helmet-placeholder--face">
                  <div>
                    <strong>Matching<br />face photograph</strong>
                    <span>Reveal layer · matching image not supplied</span>
                  </div>
                </div>
              </div>
              {lensPoint && !showFacePlaceholder && (
                <div className="helmet-lens" style={{ left: lensPoint.x, top: lensPoint.y }} aria-hidden="true" />
              )}
              <div className="absolute right-3 bottom-3 left-3 flex flex-wrap items-center justify-between gap-2 bg-[#202a23]/90 px-3 py-2.5 text-[#f1efe4]">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.08em]">Move or drag to preview the reveal lens</span>
                <button
                  type="button"
                  aria-pressed={showFacePlaceholder}
                  onClick={() => setShowFacePlaceholder((value) => !value)}
                  className="inline-flex min-h-9 items-center gap-2 bg-[#c3d94b] px-3 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.08em] text-[#202a23]"
                >
                  {showFacePlaceholder ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  {showFacePlaceholder ? 'Show helmet slot' : 'Show face slot'}
                </button>
              </div>
            </div>
            <p className="helmet-prompt mt-4">
              The circular reveal is ready for two aligned photographs. Add your helmet portrait and a matching unhelmeted portrait to activate the real image-to-image effect; these labelled panels are placeholders only.
            </p>
            <div className="mt-5 grid gap-3 border-t border-white/20 pt-4 sm:grid-cols-2">
              <p className="font-mono-tech text-[10px] uppercase leading-relaxed tracking-[0.08em] text-[#c1c8b6]">01 · Helmet photo<br /><span className="text-[#f1efe4]">Awaiting upload</span></p>
              <p className="font-mono-tech text-[10px] uppercase leading-relaxed tracking-[0.08em] text-[#c1c8b6]">02 · Matching face photo<br /><span className="text-[#f1efe4]">Awaiting upload</span></p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
