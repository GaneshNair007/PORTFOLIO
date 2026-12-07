import { ArrowDown, ArrowUpRight, Command, Layers } from 'lucide-react';
import { GithubIcon } from '../ui/BrandIcons';
import { PERSONAL } from '../../data/personal';

interface StartingGridHeroProps {
  enable3D: boolean;
  onToggle3D: () => void;
  onOpenCommand: () => void;
}

const TICKER_ITEMS = [
  'GANESH NAIR · GN07',
  'AI ENGINEER IN TRAINING',
  '27 PUBLIC REPOSITORIES',
  '12 VERIFIED CREDENTIALS',
  'IEEE EIF 2026 · 2ND PLACE',
  'FLIP THE SWITCH · TOP 20',
  'AETHER HACKCONQUEST · TOP 15',
  'SCRAPE-VERSE · TOP 50 / 7000+',
  'SYMBIOSIS INSTITUTE OF TECHNOLOGY, PUNE',
];

export default function StartingGridHero({
  enable3D,
  onToggle3D,
  onOpenCommand,
}: StartingGridHeroProps) {
  return (
    <>
      <section
        id="top"
        className="relative z-10 flex min-h-screen flex-col justify-between pt-20"
      >
        {/* Top Telemetry Strip */}
        <div className="mx-auto w-full max-w-7xl px-4 pt-4 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-3 font-mono-tech text-[11px] text-[var(--ink-muted)]">
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-2 w-2 rounded-full bg-[#d1ff00]" />
              <span className="text-[var(--ink)] font-semibold">
                {PERSONAL.name.toUpperCase()}
              </span>
              <span>/</span>
              <span>{PERSONAL.headlineTitle.toUpperCase()}</span>
            </div>
            <div>
              {PERSONAL.location.toUpperCase()} · {PERSONAL.coordinates}
            </div>
          </div>
        </div>

        {/* Center Hero Composition */}
        <div className="mx-auto my-auto w-full max-w-7xl px-4 py-10 sm:px-8 lg:py-14">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-sm border border-[var(--accent)]/35 bg-[var(--accent)]/10 px-3 py-1 font-mono-tech text-[11px] font-semibold text-[var(--accent)]">
                <span>STARTING GRID · SECTOR 00</span>
                <span>·</span>
                <span>B.TECH AI &amp; ML</span>
              </div>

              <h1 className="mt-5 font-display text-[3.4rem] font-extrabold uppercase leading-[0.88] tracking-[-0.025em] text-[var(--ink)] sm:text-[5.5rem] lg:text-[7.25rem]">
                EVERY TURN <br />
                <span className="font-serif-italic font-normal lowercase tracking-normal text-[var(--accent)]">
                  tells a
                </span>{' '}
                STORY.
              </h1>

              <p className="mt-6 max-w-xl rounded-sm bg-[var(--bg)]/60 px-3 py-2 -mx-3 text-base leading-relaxed text-[var(--ink)]/85 backdrop-blur-[3px] sm:text-lg">
                {PERSONAL.tagline} Second-year B.Tech AI and Machine Learning student —{' '}
                {PERSONAL.degreeWindow} — and {PERSONAL.leadership}.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#work"
                  data-cursor="EXPLORE"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-sm bg-[#d1ff00] px-6 py-2.5 font-mono-tech text-xs font-bold uppercase tracking-wider text-[#0e0e10] transition-transform hover:-translate-y-0.5"
                >
                  <span>Start the lap</span>
                  <ArrowDown className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={onToggle3D}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-sm border border-[var(--border)] bg-[var(--surface)]/90 px-4 py-2.5 font-mono-tech text-xs text-[var(--ink)] transition-colors hover:border-[var(--accent)] cursor-pointer"
                >
                  <Layers className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>{enable3D ? 'Skip experience / 2D view' : 'Enable 3D F1 helmet & track'}</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenCommand}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-sm border border-[var(--border)] bg-[var(--bg)]/85 px-4 py-2.5 font-mono-tech text-xs text-[var(--ink)] transition-colors hover:border-[var(--ink)] cursor-pointer"
                >
                  <Command className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>Quick jump (Ctrl+K)</span>
                </button>

                <a
                  href={PERSONAL.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="OPEN"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-sm border border-[var(--border)] bg-[var(--bg)]/85 px-4 py-2.5 font-mono-tech text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
                >
                  <GithubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            {/* Right: Driver Card (offset cleanly so 3D Helmet centerpiece remains visible above/behind) */}
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <div className="editorial-surface w-full max-w-[290px] rounded-sm p-3 backdrop-blur-md">
                <div className="flex items-center justify-between pb-2 font-mono-tech text-[10px] text-[var(--ink-muted)]">
                  <span className="text-[var(--accent)] font-bold">DRIVER // GN07</span>
                  <span>SIT PUNE</span>
                </div>
                <div className="aspect-[4/5] overflow-hidden bg-[var(--bg)]">
                  <img
                    src={PERSONAL.media.ieeePhotoPath}
                    alt="Ganesh Nair holding IEEE Maharashtra Section award"
                    width={360}
                    height={450}
                    fetchPriority="high"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between border-t border-[var(--border)] pt-2 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                  <span>{PERSONAL.location}</span>
                  <span>
                    {PERSONAL.linkedinConnectionsSnapshot.replace(' (dated profile snapshot)', '')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Volt-Lime Lando Marquee Ticker */}
        <div className="w-full overflow-hidden border-y border-[#0e0e10] bg-[#d1ff00] py-3 text-[#0e0e10]">
          <div className="animate-ticker flex items-center gap-8">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
              <span
                key={idx}
                className="flex items-center gap-8 font-display text-lg font-extrabold uppercase tracking-wide whitespace-nowrap sm:text-xl"
              >
                <span>{item}</span>
                <span className="inline-block h-2 w-2 rotate-45 bg-[#0e0e10]" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Stark Warm Off-White Lando Curtain Manifesto */}
      <section className="paper-section lando-topo-paper relative z-10 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--paper-muted)]">
                // MANIFESTO · ON TRACK &amp; OFF TRACK
              </div>
              <h2 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.92] text-[var(--paper-ink)] sm:text-6xl">
                REAL PROTOTYPES. VERIFIED METRICS. ZERO INFLATED CLAIMS.
              </h2>
            </div>
            <div className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end">
              <a
                href="#work"
                data-cursor="TRACK"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#0e0e10] px-5 py-2.5 font-mono-tech text-xs font-semibold uppercase text-[#f4f2ed] transition-opacity hover:opacity-85"
              >
                <span>On Track: Builds</span>
                <ArrowUpRight className="h-4 w-4 text-[#d1ff00]" />
              </a>
              <a
                href="#about"
                data-cursor="LENS"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[var(--paper-ink)] px-5 py-2.5 font-mono-tech text-xs font-semibold uppercase text-[var(--paper-ink)] transition-colors hover:bg-[var(--paper-ink)] hover:text-[var(--paper-bg)]"
              >
                <span>Off Track: Helmet</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 border-y border-[var(--paper-border)] sm:grid-cols-4">
            <div className="border-r border-[var(--paper-border)] py-5 pr-4">
              <div className="font-mono-tech text-[11px] text-[var(--paper-muted)]">IDENTITY</div>
              <div className="mt-1 font-display text-xl font-bold uppercase text-[var(--paper-ink)]">
                {PERSONAL.headlineTitle}
              </div>
            </div>
            <div className="py-5 pl-4 sm:border-r sm:border-[var(--paper-border)] sm:pr-4">
              <div className="font-mono-tech text-[11px] text-[var(--paper-muted)]">PUBLIC REPOS</div>
              <div className="mt-1 font-display text-xl font-bold uppercase text-[var(--paper-ink)]">
                27 Repositories
              </div>
            </div>
            <div className="border-t border-r border-[var(--paper-border)] py-5 pr-4 sm:border-t-0 sm:pl-4">
              <div className="font-mono-tech text-[11px] text-[var(--paper-muted)]">CREDENTIALS</div>
              <div className="mt-1 font-display text-xl font-bold uppercase text-[var(--paper-ink)]">
                12 Verified Certs
              </div>
            </div>
            <div className="border-t border-[var(--paper-border)] py-5 pl-4 sm:border-t-0">
              <div className="font-mono-tech text-[11px] text-[var(--paper-muted)]">COMMUNITY</div>
              <div className="mt-1 font-display text-xl font-bold uppercase text-[var(--paper-ink)]">
                GDSC SIT · AIML
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
