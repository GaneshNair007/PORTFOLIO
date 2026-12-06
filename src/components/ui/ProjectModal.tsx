import { useEffect } from 'react';
import { X, ExternalLink, Award } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import type { ProjectEntry } from '../../data/projects';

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
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="editorial-surface relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-sm p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-5 right-5 flex min-h-[36px] min-w-[36px] items-center justify-center rounded-sm border border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex flex-wrap items-center gap-2 font-mono-tech text-xs text-[var(--ink-muted)]">
          {project.turnLabel && <span className="text-[var(--accent)]">{project.turnLabel} ·</span>}
          <span>{project.category}</span>
          <span>/</span>
          <span>{project.status}</span>
          <span>/</span>
          <span>{project.language} ({project.year})</span>
        </div>

        <h3 id="project-modal-title" className="mt-3 font-display text-2xl font-bold text-[var(--ink)] sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-1 text-sm text-[var(--ink-muted)]">{project.positioning}</p>

        {project.recognition && (
          <div className="mt-4 inline-flex items-start gap-2 rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--ink)]">
            <Award className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
            <span>{project.recognition}</span>
          </div>
        )}

        <p className="mt-5 text-sm leading-relaxed text-[var(--ink)] sm:text-base">{project.description}</p>

        <div className="mt-6 space-y-4 border-t border-[var(--border)] pt-5">
          <div>
            <h4 className="font-mono-tech text-xs text-[var(--ink-muted)]">Problem</h4>
            <p className="mt-1 text-sm text-[var(--ink)]">{project.problem}</p>
          </div>
          <div>
            <h4 className="font-mono-tech text-xs text-[var(--ink-muted)]">Contribution</h4>
            <p className="mt-1 text-sm text-[var(--ink)]">{project.contribution}</p>
          </div>
          <div>
            <h4 className="font-mono-tech text-xs text-[var(--ink-muted)]">Verified Scope &amp; Evidence</h4>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">{project.evidenceNote}</p>
          </div>
        </div>

        <div className="mt-6 border-t border-[var(--border)] pt-5">
          <h4 className="font-mono-tech text-xs text-[var(--ink-muted)]">Repository Stack</h4>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-sm border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono-tech text-xs text-[var(--ink)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-7 flex flex-wrap gap-3 border-t border-[var(--border)] pt-5">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-sm border border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-xs font-semibold text-[var(--ink)] hover:border-[var(--ink)]"
          >
            <GithubIcon className="h-4 w-4" />
            <span>Open source code</span>
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-sm bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-ink)]"
            >
              <ExternalLink className="h-4 w-4" />
              <span>Visit deployment</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
