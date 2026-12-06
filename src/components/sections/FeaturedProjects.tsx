import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Maximize2 } from 'lucide-react';
import { GithubIcon } from '../ui/BrandIcons';
import { PROJECTS, type ProjectEntry } from '../../data/portfolioData';

interface FeaturedProjectsProps {
  onSelectProject: (project: ProjectEntry) => void;
}

const ACCENT_MAP: Record<ProjectEntry['accent'], string> = {
  cyan: 'from-cyan-400/20 via-sky-500/5 to-transparent border-cyan-400/25',
  violet: 'from-violet-500/20 via-fuchsia-500/5 to-transparent border-violet-400/25',
  emerald: 'from-emerald-400/20 via-teal-500/5 to-transparent border-emerald-400/25',
  amber: 'from-amber-400/20 via-orange-500/5 to-transparent border-amber-400/25',
  rose: 'from-rose-400/20 via-pink-500/5 to-transparent border-rose-400/25',
  indigo: 'from-indigo-400/20 via-blue-500/5 to-transparent border-indigo-400/25',
};

function TiltFlagshipCard({
  project,
  index,
  onSelect,
}: {
  project: ProjectEntry;
  index: number;
  onSelect: (p: ProjectEntry) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y / rect.height) - 0.5) * -7;
    const ry = ((x / rect.width) - 0.5) * 7;
    el.style.transform = `perspective(950px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(4px)`;
    el.style.setProperty('--glow-x', `${x}px`);
    el.style.setProperty('--glow-y', `${y}px`);
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = 'perspective(950px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.06 }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        data-cursor="INSPECT"
        style={{ transition: 'transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)' }}
        className={`glass-panel group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br ${ACCENT_MAP[project.accent]} p-6`}
      >
        {/* Dynamic pointer specular highlight */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(420px circle at var(--glow-x, 50%) var(--glow-y, 50%), rgba(56, 189, 248, 0.14), transparent 55%)',
          }}
        />

        <div className="relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-tech text-[11px] uppercase tracking-wider text-cyan-300">
              {String(index + 1).padStart(2, '0')} · {project.category}
            </span>
            <span className="rounded-full border border-white/10 bg-slate-950/60 px-2.5 py-0.5 font-mono-tech text-[11px] text-slate-200">
              {project.metricBadge}
            </span>
          </div>

          <h3 className="mt-4 font-display text-2xl font-bold text-white transition-colors group-hover:text-cyan-200">
            {project.title}
          </h3>
          <p className="mt-1 text-xs font-medium text-slate-300">{project.subtitle}</p>
          <p className="mt-3 text-sm leading-relaxed text-slate-300/95">{project.description}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-white/10 bg-slate-950/55 px-2 py-0.5 font-mono-tech text-[11px] text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4">
          <div className="flex items-center gap-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-950/70 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>Code</span>
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="LIVE ↗"
                className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-400/15 border border-cyan-400/35 px-3 py-1.5 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-400 hover:text-slate-950"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Live</span>
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-200 transition-colors hover:text-cyan-300 cursor-pointer"
          >
            <span>Architecture</span>
            <Maximize2 className="h-3.5 w-3.5" />
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function FeaturedProjects({ onSelectProject }: FeaturedProjectsProps) {
  const featured = PROJECTS.filter((p) => p.featured);

  return (
    <section id="projects" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="font-mono-tech text-xs uppercase tracking-widest text-cyan-400">
              02 // Flagship Systems
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Engineered from first principles to live production.
            </h2>
          </div>
          <a
            href="#archive"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/70 px-4 py-2 font-mono-tech text-xs text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
          >
            <span>Jump to all {PROJECTS.length} repos</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, idx) => (
            <TiltFlagshipCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
