import { useMemo, useState } from 'react';
import { ExternalLink, Search, Sparkles, ArrowUpRight } from 'lucide-react';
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
    <section id="archive" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-widest text-violet-300">
              03 // Complete Repository Index
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Every shipped repository ({PROJECTS.length}).
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            Filter across AI swarms, YOLOv8 edge vision, quantum optimization, ML notebooks, and C foundations.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="glass-panel mt-8 rounded-3xl p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`rounded-xl px-3 py-1.5 font-mono-tech text-xs transition-all cursor-pointer ${
                      active
                        ? 'bg-cyan-400 text-slate-950 font-semibold shadow-md shadow-cyan-500/20'
                        : 'border border-slate-700/70 bg-slate-900/60 text-slate-300 hover:border-cyan-400/40 hover:text-white'
                    }`}
                  >
                    {cat} ({counts[cat] || 0})
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative flex-1 sm:w-64">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search stack, repo, topic..."
                  aria-label="Search repositories"
                  className="w-full rounded-xl border border-slate-700/80 bg-slate-950/70 py-2 pr-3 pl-9 text-xs text-white placeholder-slate-500 outline-none focus:border-cyan-400"
                />
              </div>

              <button
                type="button"
                onClick={() => setLiveOnly((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 font-mono-tech text-xs transition-colors cursor-pointer ${
                  liveOnly
                    ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300'
                    : 'border-slate-700/80 bg-slate-950/70 text-slate-300 hover:border-slate-500'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Live Only</span>
              </button>
            </div>
          </div>
        </div>

        {/* Repository Grid */}
        {filtered.length === 0 ? (
          <div className="glass-panel mt-6 rounded-3xl p-10 text-center">
            <p className="text-sm text-slate-300">No repositories matched your filter.</p>
            <button
              type="button"
              onClick={() => {
                setCategory('All');
                setQuery('');
                setLiveOnly(false);
              }}
              className="mt-3 rounded-xl bg-cyan-400 px-4 py-2 text-xs font-semibold text-slate-950 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <div
                key={project.id}
                className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[11px] text-cyan-300">
                      {project.language} · {project.year}
                    </span>
                    <span className="rounded-md border border-slate-700/70 bg-slate-900/80 px-2 py-0.5 font-mono-tech text-[10px] text-slate-300">
                      {project.category}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="mt-2.5 text-left font-display text-lg font-bold text-white transition-colors hover:text-cyan-300 cursor-pointer"
                  >
                    {project.title}
                  </button>
                  <p className="mt-1 text-xs text-slate-400 line-clamp-2">{project.description}</p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((s) => (
                      <span
                        key={s}
                        className="rounded-md border border-slate-800 bg-slate-950/60 px-2 py-0.5 font-mono-tech text-[10px] text-slate-300"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3">
                  <div className="flex items-center gap-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-slate-300 hover:text-white"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      <span>Repo</span>
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-emerald-300 hover:text-emerald-200"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live</span>
                      </a>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-cyan-300 hover:text-cyan-200 cursor-pointer"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="h-3 w-3" />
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
