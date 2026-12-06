import { useRef, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { PERSONAL } from '../../data/personal';

export default function HelmetRevealSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [lensPos, setLensPos] = useState<{ x: number; y: number } | null>(null);
  const [revealAll, setRevealAll] = useState(false);
  const [customHelmetMissing, setCustomHelmetMissing] = useState(false);

  const updatePointer = (clientX: number, clientY: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setLensPos({
      x: clientX - rect.left,
      y: clientY - rect.top,
    });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    updatePointer(e.clientX, e.clientY);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches[0]) {
      updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleLeave = () => {
    setLensPos(null);
  };

  const radius = 115;
  const maskStyle: React.CSSProperties = revealAll
    ? {
        WebkitMaskImage: 'radial-gradient(circle 0px at 50% 50%, black 0%, transparent 0%)',
        maskImage: 'radial-gradient(circle 0px at 50% 50%, black 0%, transparent 0%)',
        opacity: 0,
      }
    : lensPos
      ? {
          WebkitMaskImage: `radial-gradient(circle ${radius}px at ${lensPos.x}px ${lensPos.y}px, transparent 0%, transparent 94%, black 100%)`,
          maskImage: `radial-gradient(circle ${radius}px at ${lensPos.x}px ${lensPos.y}px, transparent 0%, transparent 94%, black 100%)`,
        }
      : {};

  return (
    <section id="about" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Editorial Transition Header */}
        <div className="border-t border-[var(--border)] pt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono-tech text-xs text-[var(--accent)]">
                ACT 02 · BEHIND THE HELMET
              </p>
              <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-[var(--ink)] sm:text-6xl">
                The person{' '}
                <span className="font-serif-italic font-normal text-[var(--accent)]">
                  behind the code.
                </span>
              </h2>
            </div>
            <div className="font-mono-tech text-xs text-[var(--ink-muted)]">
              ON TRACK · OFF TRACK
            </div>
          </div>
        </div>

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-12">
          {/* Left: Signature Circular Helmet-to-Face Reveal */}
          <div className="lg:col-span-6">
            <div
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleLeave}
              onTouchStart={handleTouchMove}
              onTouchMove={handleTouchMove}
              data-cursor="LENS"
              className="editorial-surface relative aspect-[4/5] w-full overflow-hidden rounded-sm select-none"
            >
              {/* Layer B (Underneath): Ganesh Nair Real Portrait */}
              <img
                src={PERSONAL.media.facePath}
                alt="Racing helmet visor revealed underneath the helmet shell"
                className="h-full w-full object-cover object-top"
              />

              {/* Layer A (Top): Custom helmet.jpg if present, or aligned F1 Visor Helmet Graphic */}
              <div
                className="pointer-events-none absolute inset-0 transition-opacity duration-200"
                style={maskStyle}
              >
                {!customHelmetMissing ? (
                  <img
                    src={PERSONAL.media.helmetCustomPath}
                    alt="Ganesh Nair wearing racing helmet"
                    onError={() => setCustomHelmetMissing(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="relative flex h-full w-full flex-col items-center justify-center bg-[#0d0d11] p-6 text-center">
                    {/* Crisp F1 Carbon & Vermilion Helmet Visor Graphic */}
                    <svg
                      viewBox="0 0 360 420"
                      className="h-[78%] w-auto"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient id="shellGrad" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#27272e" />
                          <stop offset="55%" stopColor="#141418" />
                          <stop offset="100%" stopColor="#09090b" />
                        </linearGradient>
                        <linearGradient id="visorGrad" x1="0" y1="0" x2="1" y2="0.4">
                          <stop offset="0%" stopColor="#ff4d29" stopOpacity="0.92" />
                          <stop offset="48%" stopColor="#1e1b2e" stopOpacity="0.96" />
                          <stop offset="100%" stopColor="#ff4d29" stopOpacity="0.85" />
                        </linearGradient>
                      </defs>
                      {/* Helmet outer dome */}
                      <path
                        d="M180 34 C92 34, 40 105, 42 204 C44 282, 84 352, 148 372 L248 364 C296 346, 320 278, 318 196 C316 98, 268 34, 180 34 Z"
                        fill="url(#shellGrad)"
                        stroke="#3f3f46"
                        strokeWidth="3"
                      />
                      {/* Top racing aero stripe */}
                      <path d="M164 36 L196 36 L206 140 L154 140 Z" fill="#ff4d29" />
                      {/* Chin guard */}
                      <path
                        d="M66 244 L294 240 C286 312, 240 356, 180 364 C116 362, 74 316, 66 244 Z"
                        fill="#18181d"
                        stroke="#2e2e36"
                        strokeWidth="2"
                      />
                      {/* Visor viewport */}
                      <path
                        d="M64 156 C108 134, 252 134, 296 156 C302 192, 294 226, 276 238 C220 246, 140 246, 84 238 C66 226, 58 192, 64 156 Z"
                        fill="url(#visorGrad)"
                        stroke="#f4f2ed"
                        strokeWidth="2"
                      />
                      {/* Visor specular glint */}
                      <path
                        d="M90 162 L152 156 L124 220 L82 214 Z"
                        fill="#ffffff"
                        opacity="0.18"
                      />
                      <text
                        x="180"
                        y="314"
                        textAnchor="middle"
                        fill="#9a978f"
                        fontSize="12"
                        fontFamily="IBM Plex Mono, monospace"
                        letterSpacing="3"
                      >
                        GN // 007
                      </text>
                    </svg>
                    <p className="mt-2 font-mono-tech text-[11px] text-[#9a978f]">
                      Helmet placeholder active: supply <code className="text-[#ff4d29]">public/images/portrait/helmet.jpg</code> to replace visor overlay
                    </p>
                  </div>
                )}
              </div>

              {/* Clean circular lens border ring following cursor */}
              {lensPos && !revealAll && (
                <div
                  className="pointer-events-none absolute top-0 left-0 rounded-full border-2 border-[var(--accent)] shadow-[0_0_24px_rgba(255,77,41,0.35)]"
                  style={{
                    width: radius * 2,
                    height: radius * 2,
                    transform: `translate3d(${lensPos.x - radius}px, ${lensPos.y - radius}px, 0)`,
                  }}
                />
              )}

              {/* Bottom bar inside portrait */}
              <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between gap-2 bg-[var(--bg)]/90 px-3 py-2 border border-[var(--border)]">
                <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                  Move cursor or drag across visor to reveal
                </span>
                <button
                  type="button"
                  onClick={() => setRevealAll((r) => !r)}
                  className="inline-flex min-h-[32px] items-center gap-1.5 rounded-sm bg-[var(--accent)] px-2.5 py-1 font-mono-tech text-[11px] font-semibold text-[var(--accent-ink)] cursor-pointer"
                >
                  {revealAll ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                  <span>{revealAll ? 'Helmet on' : 'Reveal face'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right: Editorial Narrative & Second Real Photo */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4 text-base leading-relaxed text-[var(--ink)]">
              {PERSONAL.story.map((p, idx) => (
                <p key={idx} className={idx > 0 ? 'text-[var(--ink-muted)]' : 'font-medium'}>
                  {p}
                </p>
              ))}
            </div>

            <div className="grid gap-4 border-y border-[var(--border)] py-5 sm:grid-cols-2">
              <div>
                <div className="font-mono-tech text-[11px] text-[var(--accent)]">EDUCATION</div>
                <div className="mt-1 text-sm font-bold text-[var(--ink)]">
                  {PERSONAL.institution}
                </div>
                <div className="mt-0.5 text-xs text-[var(--ink-muted)]">
                  B.Tech AI &amp; ML · {PERSONAL.degreeWindow}
                </div>
              </div>
              <div>
                <div className="font-mono-tech text-[11px] text-[var(--accent)]">COMMUNITY</div>
                <div className="mt-1 text-sm font-bold text-[var(--ink)]">
                  AIML Coordinator, GDSC SIT
                </div>
                <div className="mt-0.5 text-xs text-[var(--ink-muted)]">
                  Student community role (2026 to Present)
                </div>
              </div>
            </div>

            <figure className="editorial-surface rounded-sm p-3">
              <div className="aspect-[16/10] overflow-hidden bg-[var(--bg)]">
                <img
                  src={PERSONAL.media.codexPhotoPath}
                  alt="Ganesh Nair at Build With Codex workshop"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <figcaption className="mt-2.5 flex items-center justify-between font-mono-tech text-xs text-[var(--ink-muted)]">
                <span>Build With Codex 2026 — Selected Participant</span>
                <span>{PERSONAL.location}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
