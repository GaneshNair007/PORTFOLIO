import { Wrench, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from '../ui/BrandIcons';
import { GARAGE_PROJECTS } from '../../data/projects';

export default function GarageSection() {
  return (
    <section id="garage" className="paper-section lando-topo-paper relative z-10 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--paper-border)] pb-6">
          <div>
            <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--paper-muted)]">
              PIT LANE · CURRENTLY IN THE GARAGE
            </p>
            <h2 className="mt-2 font-display text-4xl font-extrabold uppercase text-[var(--paper-ink)] sm:text-6xl">
              Systems currently in development
            </h2>
          </div>
          <p className="max-w-md text-xs text-[var(--paper-muted)] sm:text-sm">
            Experimental builds actively under construction. None of the items below are shipped as finished products.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {GARAGE_PROJECTS.map((item, idx) => (
            <div
              key={item.id}
              className="paper-card rounded-sm p-6 sm:p-8 flex flex-col justify-between transition-colors hover:border-[var(--paper-ink)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-[var(--paper-border)] pb-3">
                  <span className="inline-flex items-center gap-2 rounded-sm bg-[#d1ff00] px-2.5 py-1 font-mono-tech text-[11px] font-bold text-[#0e0e10]">
                    <Wrench className="h-3.5 w-3.5" />
                    <span>{item.status}</span>
                  </span>
                  <span className="font-mono-tech text-[11px] text-[var(--paper-muted)]">
                    BAY 0{idx + 1} · ENGINEERING LAB
                  </span>
                </div>

                <h3 className="mt-5 font-display text-3xl font-extrabold uppercase text-[var(--paper-ink)]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--paper-muted)]">
                  {item.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {item.plannedFocus.map((focus) => (
                    <span
                      key={focus}
                      className="rounded-sm border border-[var(--paper-border)] bg-[var(--paper-bg)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--paper-ink)]"
                    >
                      {focus}
                    </span>
                  ))}
                </div>
              </div>

              {item.githubUrl && (
                <div className="mt-6 border-t border-[var(--paper-border)] pt-4">
                  <a
                    href={item.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="OPEN"
                    className="inline-flex min-h-[38px] items-center gap-1.5 font-mono-tech text-xs font-semibold text-[var(--paper-ink)] hover:underline"
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                    <span>Inspect WIP repository</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
