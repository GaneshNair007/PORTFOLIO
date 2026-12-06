import { useState } from 'react';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectEntry } from '../../data/portfolioData';

interface FeaturedProjectsProps {
  onSelectProject: (project: ProjectEntry) => void;
  onHoverAccent: (hex: string) => void;
}

export default function FeaturedProjects({
  onSelectProject,
  onHoverAccent,
}: FeaturedProjectsProps) {
  const featured = PROJECTS.filter((p) => p.featured);
  const [hovered, setHovered] = useState<ProjectEntry | null>(null);
  const [previewPos, setPreviewPos] = useState({ x: 40, y: 140 });

  const clampPos = (clientX: number, clientY: number) => ({
    x: Math.min(Math.max(clientX + 24, 16), window.innerWidth - 360),
    y: Math.min(Math.max(clientY - 90, 80), window.innerHeight - 240),
  });

  const handleEnter = (project: ProjectEntry, e: React.MouseEvent<HTMLDivElement>) => {
    setHovered(project);
    setPreviewPos(clampPos(e.clientX, e.clientY));
    onHoverAccent(project.accentHex);
  };

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!hovered) return;
    setPreviewPos(clampPos(e.clientX, e.clientY));
  };

  const handleLeave = () => {
    setHovered(null);
    onHoverAccent('#ff4d29');
  };

  return (
    <section id="work" className="relative z-10 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-8">
          <div>
            <p className="font-mono-tech text-xs text-[var(--accent)]">Selected work</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-5xl">
              Twelve systems built for real inputs
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[var(--ink-muted)]">
            Hover a row to preview its architecture and shift the 3D field, or select any title to inspect the stack.
          </p>
        </div>

        {/* Dennis Snellenberg full-bleed editorial row index */}
        <div
          className="border-t border-[var(--border)]"
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
        >
          {featured.map((project, idx) => {
            const isHovered = hovered?.id === project.id;
            return (
              <div
                key={project.id}
                onMouseEnter={(e) => handleEnter(project, e)}
                data-cursor="VIEW"
                className="group relative border-b border-[var(--border)] transition-colors hover:bg-[var(--surface)]/75"
              >
                <div className="flex flex-col gap-3 py-5 sm:py-6 md:grid md:grid-cols-12 md:items-center md:gap-4 px-2 sm:px-3">
                  <div className="flex items-center gap-4 md:col-span-5">
                    <span
                      className="font-mono-tech text-xs transition-colors"
                      style={{ color: isHovered ? project.accentHex : 'var(--ink-muted)' }}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-left font-display text-xl font-bold tracking-tight text-[var(--ink)] transition-transform duration-300 group-hover:translate-x-2 sm:text-2xl cursor-pointer"
                    >
                      {project.title}
                    </button>
                  </div>

                  <div className="text-xs text-[var(--ink-muted)] md:col-span-3 sm:text-sm">
                    {project.category}
                  </div>

                  <div className="font-mono-tech text-xs text-[var(--ink-muted)] md:col-span-2">
                    {project.stack.slice(0, 2).join(' · ')}
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-3 md:col-span-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="LIVE"
                        className="inline-flex min-h-[36px] items-center gap-1 rounded-sm border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        <ExternalLink className="h-3 w-3" />
                        <span>Live</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      aria-label={`Inspect ${project.title}`}
                      className="inline-flex min-h-[36px] items-center gap-1 font-mono-tech text-xs text-[var(--ink-muted)] transition-colors group-hover:text-[var(--ink)] cursor-pointer"
                    >
                      <span>Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Cursor-tracked floating preview card on desktop */}
      {hovered && (
        <div
          className="pointer-events-none fixed top-0 left-0 z-40 hidden w-[340px] rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5 shadow-2xl transition-transform duration-75 ease-out lg:block"
          style={{
            transform: `translate3d(${previewPos.x}px, ${previewPos.y}px, 0)`,
            borderTopWidth: '3px',
            borderTopColor: hovered.accentHex,
          }}
          aria-hidden="true"
        >
          <div className="flex items-center justify-between font-mono-tech text-[11px] text-[var(--ink-muted)]">
            <span>{hovered.language}</span>
            <span style={{ color: hovered.accentHex }}>{hovered.metricBadge}</span>
          </div>
          <div className="mt-2 font-display text-lg font-bold text-[var(--ink)]">
            {hovered.title}
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
            {hovered.description}
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-3">
            {hovered.stack.slice(0, 4).map((s) => (
              <span
                key={s}
                className="rounded-sm border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--ink)]"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
