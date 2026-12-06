import { ArrowDown, Command, Layers } from 'lucide-react';
import { GithubIcon } from '../ui/BrandIcons';
import { PERSONAL } from '../../data/personal';

interface StartingGridHeroProps {
  enable3D: boolean;
  onToggle3D: () => void;
  onOpenCommand: () => void;
}

export default function StartingGridHero({
  enable3D,
  onToggle3D,
  onOpenCommand,
}: StartingGridHeroProps) {
  return (
    <section id="top" className="relative z-10 flex min-h-[92vh] flex-col justify-between pt-24 pb-12 sm:pt-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-8">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="font-mono-tech text-xs text-[var(--accent)]">
              STARTING GRID · {PERSONAL.name.toUpperCase()} · {PERSONAL.institution}
            </div>

            <h1 className="mt-4 font-display text-5xl font-extrabold leading-[0.94] tracking-[-0.03em] text-[var(--ink)] sm:text-7xl lg:text-[5.25rem]">
              EVERY TURN <br />
              <span className="font-serif-italic font-normal text-[var(--accent)]">tells a</span>{' '}
              STORY.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
              {PERSONAL.tagline} Second-year B.Tech AI and Machine Learning student ({PERSONAL.degreeWindow}) and {PERSONAL.leadership}.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                data-cursor="EXPLORE"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-90"
              >
                <span>Start the lap</span>
                <ArrowDown className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onToggle3D}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 font-mono-tech text-xs text-[var(--ink)] transition-colors hover:border-[var(--accent)] cursor-pointer"
              >
                <Layers className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>{enable3D ? 'Skip experience / 2D view' : 'Enable 3D F1 track'}</span>
              </button>

              <button
                type="button"
                onClick={onOpenCommand}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 font-mono-tech text-xs text-[var(--ink)] transition-colors hover:border-[var(--ink)] cursor-pointer"
              >
                <Command className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>Quick jump (Ctrl+K)</span>
              </button>

              <a
                href={PERSONAL.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="OPEN"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
              >
                <GithubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <div className="editorial-surface w-full max-w-[290px] rounded-sm p-3">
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
                <span>{PERSONAL.linkedinConnectionsSnapshot.replace(' (dated profile snapshot)', '')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Starting Grid telemetry bar */}
      <div className="mx-auto mt-10 w-full max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-2 border-y border-[var(--border)] bg-[var(--bg)]/85 sm:grid-cols-4">
          <div className="border-r border-[var(--border)] py-4 pr-4">
            <div className="font-mono-tech text-[11px] text-[var(--ink-muted)]">IDENTITY</div>
            <div className="mt-1 text-sm font-bold text-[var(--ink)]">{PERSONAL.headlineTitle}</div>
          </div>
          <div className="py-4 pl-4 sm:border-r sm:border-[var(--border)] sm:pr-4">
            <div className="font-mono-tech text-[11px] text-[var(--ink-muted)]">PUBLIC REPOS</div>
            <div className="mt-1 text-sm font-bold text-[var(--ink)]">27 repositories</div>
          </div>
          <div className="border-t border-r border-[var(--border)] py-4 pr-4 sm:border-t-0 sm:pl-4">
            <div className="font-mono-tech text-[11px] text-[var(--ink-muted)]">CREDENTIALS</div>
            <div className="mt-1 text-sm font-bold text-[var(--ink)]">12 verified entries</div>
          </div>
          <div className="border-t border-[var(--border)] py-4 pl-4 sm:border-t-0">
            <div className="font-mono-tech text-[11px] text-[var(--ink-muted)]">PROMPT</div>
            <div className="mt-1 font-mono-tech text-xs text-[var(--accent)]">SCROLL TO START THE JOURNEY</div>
          </div>
        </div>
      </div>
    </section>
  );
}
