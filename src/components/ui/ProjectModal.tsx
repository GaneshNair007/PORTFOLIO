import { useEffect } from 'react';
import { X, ExternalLink, CheckCircle2, Layers } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import type { ProjectEntry } from '../../data/portfolioData';

interface ProjectModalProps {
  project: ProjectEntry | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="glass-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-5 right-5 rounded-xl border border-slate-700/70 bg-slate-900/80 p-2 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 font-mono-tech text-xs text-cyan-300">
            {project.category}
          </span>
          <span className="rounded-full border border-slate-700 bg-slate-900/70 px-3 py-1 font-mono-tech text-xs text-slate-300">
            {project.language} · {project.year}
          </span>
          <span className="rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 font-mono-tech text-xs text-violet-300">
            {project.metricBadge}
          </span>
        </div>

        <h3 id="project-modal-title" className="font-display text-2xl sm:text-3xl font-bold text-white">
          {project.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-cyan-300/90">{project.subtitle}</p>

        <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">{project.description}</p>

        <div className="mt-6">
          <h4 className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-slate-400">
            <Layers className="h-3.5 w-3.5 text-cyan-400" />
            Architectural Highlights
          </h4>
          <ul className="mt-3 space-y-2.5">
            {project.highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-slate-200">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6">
          <h4 className="font-mono-tech text-xs uppercase tracking-wider text-slate-400">
            Technology Stack
          </h4>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 font-mono-tech text-xs text-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-800 pt-5">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
          >
            <GithubIcon className="h-4 w-4" />
            <span>View Source on GitHub</span>
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-transform hover:scale-[1.02]"
            >
              <ExternalLink className="h-4 w-4" />
              <span>Open Live Deployment</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
