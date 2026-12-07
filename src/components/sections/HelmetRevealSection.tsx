import { useRef, useState } from 'react';
import { Eye, EyeOff, Maximize2 } from 'lucide-react';
import { PERSONAL } from '../../data/personal';
import ImageLightbox from '../ui/ImageLightbox';

export default function HelmetRevealSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [lensPos, setLensPos] = useState<{ x: number; y: number } | null>(null);
  const [revealAll, setRevealAll] = useState(false);
  const [helmetImgMissing, setHelmetImgMissing] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<{
    title: string;
    subtitle: string;
    imageUrl: string;
  } | null>(null);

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

  const radius = 120;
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
    <section id="about" className="paper-section lando-topo-paper relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Editorial Transition Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--paper-border)] pb-8">
          <div>
            <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--paper-muted)]">
              ACT 02 · OFF TRACK · BEHIND THE HELMET
            </p>
            <h2 className="mt-2 font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-tight text-[var(--paper-ink)] sm:text-7xl">
              The person{' '}
              <span className="font-serif-italic font-normal lowercase tracking-normal">
                behind the code.
              </span>
            </h2>
          </div>
          <div className="rounded-sm bg-[#d1ff00] px-3 py-1.5 font-mono-tech text-xs font-bold text-[#0e0e10]">
            ON TRACK · OFF TRACK
          </div>
        </div>

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-12">
          {/* Left: Signature Circular Lando Helmet-to-Face Reveal */}
          <div className="lg:col-span-6">
            <div
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleLeave}
              onTouchStart={handleTouchMove}
              onTouchMove={handleTouchMove}
              data-cursor="LENS"
              className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-[var(--paper-border)] bg-[#0e0e10] select-none shadow-xl"
            >
              {/* Layer B (Underneath): Ganesh Nair Real Close-Up Portrait */}
              <img
                src={PERSONAL.media.facePath}
                alt="Ganesh Nair portrait revealed underneath helmet"
                className={`h-full w-full object-cover object-[50%_18%] transition-transform duration-500 ${
                  revealAll ? 'scale-100' : 'scale-[1.03]'
                }`}
              />

              {/* Layer A (Top): Real Helmet Photo with fallback to Lando Carbon & Volt-Lime SVG Helmet */}
              <div
                className="pointer-events-none absolute inset-0 transition-opacity duration-200"
                style={maskStyle}
              >
                {!helmetImgMissing ? (
                  <img
                    src={PERSONAL.media.helmetPath}
                    alt="Ganesh Nair wearing black and red racing helmet"
                    onError={() => setHelmetImgMissing(true)}
                    className="h-full w-full object-cover object-[76%_28%]"
                  />
                ) : (
                <div className="relative flex h-full w-full flex-col items-center justify-start bg-[#0e0e10] px-6 pt-5 pb-16">
                  <div
                    className="pointer-events-none absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        'radial-gradient(circle at 50% 35%, rgba(209, 255, 0, 0.35), transparent 60%)',
                    }}
                  />
                  <svg
                    viewBox="0 0 360 420"
                    className="relative z-10 h-[82%] w-auto"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="landoShell" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#26262e" />
                        <stop offset="55%" stopColor="#141418" />
                        <stop offset="100%" stopColor="#09090b" />
                      </linearGradient>
                      <linearGradient id="landoVisor" x1="0" y1="0" x2="1" y2="0.45">
                        <stop offset="0%" stopColor="#d1ff00" stopOpacity="0.92" />
                        <stop offset="46%" stopColor="#14181f" stopOpacity="0.96" />
                        <stop offset="100%" stopColor="#d1ff00" stopOpacity="0.88" />
                      </linearGradient>
                      <pattern
                        id="carbonWeave"
                        width="8"
                        height="8"
                        patternUnits="userSpaceOnUse"
                      >
                        <rect width="4" height="4" fill="#ffffff" fillOpacity="0.03" />
                        <rect x="4" y="4" width="4" height="4" fill="#ffffff" fillOpacity="0.03" />
                      </pattern>
                    </defs>

                    {/* Outer carbon helmet shell */}
                    <path
                      d="M180 32 C90 32, 38 104, 40 204 C42 284, 84 352, 148 372 L250 364 C298 346, 322 278, 320 196 C318 96, 270 32, 180 32 Z"
                      fill="url(#landoShell)"
                      stroke="#383842"
                      strokeWidth="3"
                    />
                    <path
                      d="M180 32 C90 32, 38 104, 40 204 C42 284, 84 352, 148 372 L250 364 C298 346, 322 278, 320 196 C318 96, 270 32, 180 32 Z"
                      fill="url(#carbonWeave)"
                    />

                    {/* Signature Electric Volt-Lime top racing stripe & chevrons */}
                    <path d="M162 34 L198 34 L208 136 L152 136 Z" fill="#d1ff00" />
                    <path d="M52 140 L108 122 L92 148 L46 164 Z" fill="#d1ff00" opacity="0.92" />
                    <path d="M308 140 L252 122 L268 148 L314 164 Z" fill="#d1ff00" opacity="0.92" />

                    {/* Chin aero spoiler */}
                    <path
                      d="M64 244 L296 240 C288 312, 240 358, 180 366 C116 364, 72 316, 64 244 Z"
                      fill="#141418"
                      stroke="#2f2f38"
                      strokeWidth="2"
                    />
                    <path d="M126 336 L234 336 L220 350 L140 350 Z" fill="#d1ff00" />

                    {/* Iridescent dark + volt visor */}
                    <path
                      d="M62 154 C106 132, 254 132, 298 154 C304 192, 296 226, 278 238 C220 246, 140 246, 82 238 C64 226, 56 192, 62 154 Z"
                      fill="url(#landoVisor)"
                      stroke="#d1ff00"
                      strokeWidth="2.2"
                    />
                    {/* Visor specular glint */}
                    <path
                      d="M88 160 L156 154 L126 220 L80 214 Z"
                      fill="#ffffff"
                      opacity="0.22"
                    />
                    {/* Visor tear-off posts */}
                    <circle cx="80" cy="184" r="4" fill="#0e0e10" stroke="#d1ff00" strokeWidth="1.5" />
                    <circle cx="280" cy="184" r="4" fill="#0e0e10" stroke="#d1ff00" strokeWidth="1.5" />

                    <text
                      x="180"
                      y="302"
                      textAnchor="middle"
                      fill="#f4f2ed"
                      fontSize="13"
                      fontFamily="IBM Plex Mono, monospace"
                      fontWeight="600"
                      letterSpacing="3"
                    >
                      GN // 07
                    </text>
                    <text
                      x="180"
                      y="322"
                      textAnchor="middle"
                      fill="#9b9890"
                      fontSize="10"
                      fontFamily="IBM Plex Mono, monospace"
                      letterSpacing="2"
                    >
                      OFF TRACK LENS
                    </text>
                  </svg>
                </div>
                )}
              </div>

              {/* Clean circular lens border ring following cursor */}
              {lensPos && !revealAll && (
                <div
                  className="pointer-events-none absolute top-0 left-0 rounded-full border-2 border-[#d1ff00] shadow-[0_0_28px_rgba(209,255,0,0.45)]"
                  style={{
                    width: radius * 2,
                    height: radius * 2,
                    transform: `translate3d(${lensPos.x - radius}px, ${lensPos.y - radius}px, 0)`,
                  }}
                />
              )}

              {/* Bottom bar inside portrait */}
              <div
                onMouseEnter={() => setLensPos(null)}
                onMouseMove={(e) => e.stopPropagation()}
                className="absolute right-3 bottom-3 left-3 z-20 flex items-center justify-between gap-2 border border-[#272730] bg-[#0e0e10]/95 px-3 py-2"
              >
                <span className="font-mono-tech text-[11px] text-[#9b9890]">
                  Move cursor or drag across visor to reveal
                </span>
                <button
                  type="button"
                  onClick={() => setRevealAll((r) => !r)}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-sm bg-[#d1ff00] px-3 py-1 font-mono-tech text-[11px] font-bold text-[#0e0e10] cursor-pointer"
                >
                  {revealAll ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                  <span>{revealAll ? 'Helmet on' : 'Reveal face'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right: Editorial Narrative & Second Real Photo */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4 text-base leading-relaxed text-[var(--paper-ink)]">
              {PERSONAL.story.map((p, idx) => (
                <p key={idx} className={idx > 0 ? 'text-[var(--paper-muted)]' : 'font-semibold'}>
                  {p}
                </p>
              ))}
            </div>

            <div className="grid gap-4 border-y border-[var(--paper-border)] py-5 sm:grid-cols-2">
              <div>
                <div className="font-mono-tech text-[11px] font-bold text-[var(--paper-ink)]">
                  EDUCATION
                </div>
                <div className="mt-1 font-display text-xl font-bold uppercase text-[var(--paper-ink)]">
                  {PERSONAL.institution}
                </div>
                <div className="mt-0.5 text-xs text-[var(--paper-muted)]">
                  B.Tech AI &amp; ML · {PERSONAL.degreeWindow}
                </div>
              </div>
              <div>
                <div className="font-mono-tech text-[11px] font-bold text-[var(--paper-ink)]">
                  COMMUNITY
                </div>
                <div className="mt-1 font-display text-xl font-bold uppercase text-[var(--paper-ink)]">
                  AIML Coordinator, GDSC SIT
                </div>
                <div className="mt-0.5 text-xs text-[var(--paper-muted)]">
                  Student community role (2026 to Present)
                </div>
              </div>
            </div>

            <figure className="paper-card rounded-sm p-3">
              <div className="aspect-[16/10] overflow-hidden bg-[#0e0e10]">
                <img
                  src={PERSONAL.media.codexPhotoPath}
                  alt="Ganesh Nair at Build With Codex workshop"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <figcaption className="mt-2.5 flex items-center justify-between font-mono-tech text-xs text-[var(--paper-muted)]">
                <span>Build With Codex 2026 — Selected Participant</span>
                <span>{PERSONAL.location}</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Lando-style OFF TRACK Editorial Photo Strip */}
        <div className="mt-16 border-t border-[var(--paper-border)] pt-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[var(--paper-muted)]">
                OFF TRACK · VISUAL ARCHIVE
              </p>
              <h3 className="mt-1 font-display text-2xl font-extrabold uppercase text-[var(--paper-ink)] sm:text-3xl">
                Away from the terminal
              </h3>
            </div>
            <span className="font-mono-tech text-xs text-[var(--paper-muted)]">
              Click any frame to inspect
            </span>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PERSONAL.media.offTrackPhotos.map((photo) => (
              <button
                key={photo.src}
                type="button"
                onClick={() =>
                  setLightboxItem({
                    title: photo.label,
                    subtitle: `${photo.tag} · ${PERSONAL.name}`,
                    imageUrl: photo.src,
                  })
                }
                data-cursor="VIEW"
                className="paper-card group relative overflow-hidden rounded-sm p-2.5 text-left cursor-pointer"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-[#0e0e10]">
                  <img
                    src={photo.src}
                    alt={photo.label}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-sm bg-[#0e0e10]/85 px-2 py-1 font-mono-tech text-[10px] text-[#d1ff00]">
                    <Maximize2 className="h-3 w-3" />
                    <span>Open</span>
                  </span>
                </div>
                <div className="mt-2.5 flex items-center justify-between font-mono-tech text-[11px]">
                  <span className="font-semibold text-[var(--paper-ink)]">{photo.label}</span>
                  <span className="text-[var(--paper-muted)]">{photo.tag}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <ImageLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </section>
  );
}
