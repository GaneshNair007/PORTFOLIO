import { Wrench, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from '../ui/BrandIcons';
import { GARAGE_PROJECTS } from '../../data/projects';

export default function GarageSection() {
  return (
    <section id="garage" className="relative z-10 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="border-t border-[var(--border)] pt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono-tech text-xs text-[var(--accent)]">PIT LANE · CURRENTLY IN THE GARAGE</p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[var(--ink)] sm:text-4xl">
                Systems currently in development
              </h2>
            </div>
            <p className="max-w-md text-xs text-[var(--ink-muted)] sm:text-sm">
              Experimental builds actively under construction. None of the items below are shipped as finished products.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {GARAGE_PROJECTS.map((item) => (
              <div
                key={item.id}
                className="editorial-surface rounded-sm p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
                    <span className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold text-[var(--accent)]">
                      <Wrench className="h-3.5 w-3.5" />
                      <span>{item.status}</span>
                    </span>
                    <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                      Engineering Lab
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {item.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.plannedFocus.map((focus) => (
                      <span
                        key={focus}
                        className="rounded-sm border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--ink)]"
                      >
                        {focus}
                      </span>
                    ))}
                  </div>
                </div>

                {item.githubUrl && (
                  <div className="mt-6 border-t border-[var(--border)] pt-4">
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1.5 font-mono-tech text-xs text-[var(--ink)] hover:text-[var(--accent)]"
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
      </div>
    </section>
  );
}
