import { useMemo, useState } from 'react';
import { ExternalLink, Search, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from '../ui/BrandIcons';
import { PROJECTS, type ProjectCategory, type ProjectEntry } from '../../data/portfolioData';

interface ArchiveSectionProps {
  onSelectProject: (project: ProjectEntry) => void;
}

const CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'AI & Agents',
  'Computer Vision',
  'Full-Stack & Cloud',
  'Quantum & Security',
  'ML & Data Science',
  'C & Foundations',
];

export default function ArchiveSection({ onSelectProject }: ArchiveSectionProps) {
  const [category, setCategory] = useState<'All' | ProjectCategory>('All');
  const [query, setQuery] = useState('');
  const [liveOnly, setLiveOnly] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (liveOnly && !p.liveUrl) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [category, query, liveOnly]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: PROJECTS.length };
    for (const p of PROJECTS) {
      map[p.category] = (map[p.category] || 0) + 1;
    }
    return map;
  }, []);

  return (
    <section id="archive" className="relative z-10 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono-tech text-xs text-[var(--accent)]">Repository ledger</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-5xl">
              All {PROJECTS.length} public repositories
            </h2>
          </div>
          <p className="text-sm text-[var(--ink-muted)]">
            Showing {filtered.length} of {PROJECTS.length}
          </p>
        </div>

        {/* Filter controls */}
        <div className="mt-8 flex flex-col gap-4 border-y border-[var(--border)] py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`min-h-[38px] rounded-sm px-3 py-1.5 font-mono-tech text-xs transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-semibold'
                      : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {cat} ({counts[cat] || 0})
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 sm:w-64">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--ink-muted)]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by repo or library..."
                aria-label="Search repositories"
                className="min-h-[38px] w-full rounded-sm border border-[var(--border)] bg-[var(--surface)] py-1.5 pr-3 pl-9 text-xs text-[var(--ink)] placeholder-[var(--ink-muted)] outline-none focus:border-[var(--accent)]"
              />
            </div>

            <button
              type="button"
              onClick={() => setLiveOnly((v) => !v)}
              className={`min-h-[38px] rounded-sm border px-3 py-1.5 font-mono-tech text-xs transition-colors cursor-pointer ${
                liveOnly
                  ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)] font-semibold'
                  : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              Live only
            </button>
          </div>
        </div>

        {/* Clean Developer OS Ledger */}
        {filtered.length === 0 ? (
          <div className="border-b border-[var(--border)] py-12 text-center">
            <p className="text-sm text-[var(--ink-muted)]">
              No repositories match "{query}". Clear the search or switch back to All.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('All');
                setQuery('');
                setLiveOnly(false);
              }}
              className="mt-4 min-h-[40px] rounded-sm bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-ink)] cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div>
            {filtered.map((project) => (
              <div
                key={project.id}
                className="grid gap-2 border-b border-[var(--border)] py-4 transition-colors hover:bg-[var(--surface)]/70 md:grid-cols-12 md:items-center md:gap-4 px-2"
              >
                <div className="md:col-span-4">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="text-left font-display text-base font-bold text-[var(--ink)] hover:text-[var(--accent)] cursor-pointer"
                  >
                    {project.title}
                  </button>
                  <div className="mt-0.5 text-xs text-[var(--ink-muted)] line-clamp-1">
                    {project.subtitle}
                  </div>
                </div>

                <div className="font-mono-tech text-xs text-[var(--ink-muted)] md:col-span-3">
                  {project.category}
                </div>

                <div className="font-mono-tech text-xs text-[var(--ink)] md:col-span-2">
                  {project.language} · {project.year}
                </div>

                <div className="flex items-center justify-between md:justify-end gap-3 md:col-span-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1.5 font-mono-tech text-xs text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                    <span>Repo</span>
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1 font-mono-tech text-xs text-[var(--accent)] hover:underline"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Live</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex min-h-[36px] items-center gap-1 font-mono-tech text-xs text-[var(--ink)] hover:text-[var(--accent)] cursor-pointer"
                  >
                    <span>Inspect</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
