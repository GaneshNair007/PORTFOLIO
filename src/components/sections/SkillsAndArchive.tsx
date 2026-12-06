import { useMemo, useState } from 'react';
import { ExternalLink, Search, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from '../ui/BrandIcons';
import { PERSONAL } from '../../data/personal';
import { ALL_REPOSITORIES, type ProjectCategory, type ProjectEntry } from '../../data/projects';

interface SkillsAndArchiveProps {
  onSelectProject: (project: ProjectEntry) => void;
}

const CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'AI & Agents',
  'Computer Vision',
  'Full-Stack & Cloud',
  'ML & Data Science',
  'Foundations',
];

export default function SkillsAndArchive({ onSelectProject }: SkillsAndArchiveProps) {
  const [category, setCategory] = useState<'All' | ProjectCategory>('All');
  const [query, setQuery] = useState('');
  const [liveOnly, setLiveOnly] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_REPOSITORIES.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (liveOnly && !p.liveUrl) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.positioning.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [category, query, liveOnly]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: ALL_REPOSITORIES.length };
    for (const p of ALL_REPOSITORIES) {
      map[p.category] = (map[p.category] || 0) + 1;
    }
    return map;
  }, []);

  return (
    <section id="archive" className="paper-section relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 space-y-16">
        {/* Honest Independent Skills Foundation */}
        <div className="border-t border-[var(--border)] pt-12">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="section-kicker">Skills · in practice</p>
              <h2 className="section-heading mt-5 text-5xl sm:text-6xl">
                Learn by <em>building.</em>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)]">
                {PERSONAL.aiAssistedWorkflowNote}
              </p>
            </div>

            <div className="lg:col-span-7 grid gap-4 sm:grid-cols-3">
              {PERSONAL.independentSkills.map((grp) => (
                <div key={grp.group} className="skill-profile-group">
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">{grp.group}</h3>
                  <ul className="mt-3 space-y-2">
                    {grp.items.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-1.5 text-xs"
                      >
                        <span className="text-[var(--ink)]">{item.name}</span>
                        <span className="font-mono-tech text-[10px] text-[var(--accent)]">
                          {item.level}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Full Repository Ledger */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="section-kicker">Project archive · {ALL_REPOSITORIES.length} case files</p>
              <h2 className="section-heading mt-4 text-5xl sm:text-6xl">
                All the <em>other turns.</em>
              </h2>
            </div>
            <p className="font-mono-tech text-xs text-[var(--ink-muted)]">
              Showing {filtered.length} of {ALL_REPOSITORIES.length}
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-4 border-y border-[var(--border)] py-4 lg:flex-row lg:items-center lg:justify-between">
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
                Live demos only
              </button>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="border-b border-[var(--border)] py-10 text-center">
              <p className="text-sm text-[var(--ink-muted)]">No repositories match "{query}".</p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setQuery('');
                  setLiveOnly(false);
                }}
                className="mt-3 min-h-[38px] rounded-sm bg-[var(--accent)] px-4 py-1.5 text-xs font-semibold text-[var(--accent-ink)] cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div>
              {filtered.map((project) => (
                <div
                  key={project.id}
                  className="grid gap-2 border-b border-[var(--border)] py-4 transition-colors hover:bg-[var(--surface)]/75 md:grid-cols-12 md:items-center md:gap-4 px-2"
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
                      {project.positioning}
                    </div>
                  </div>

                  <div className="font-mono-tech text-xs text-[var(--ink-muted)] md:col-span-3">
                    {project.category} · {project.status}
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
                      <span>Spec</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
