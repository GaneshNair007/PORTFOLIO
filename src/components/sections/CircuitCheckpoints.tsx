import { motion } from 'framer-motion';
import { ExternalLink, ArrowUpRight, Award } from 'lucide-react';
import { GithubIcon } from '../ui/BrandIcons';
import { CIRCUIT_CHECKPOINTS, type ProjectEntry } from '../../data/projects';

interface CircuitCheckpointsProps {
  onSelectProject: (project: ProjectEntry) => void;
  onActiveAccent: (hex: string) => void;
  activeTurnId: string | null;
}

export default function CircuitCheckpoints({
  onSelectProject,
  onActiveAccent,
  activeTurnId,
}: CircuitCheckpointsProps) {
  return (
    <section id="work" className="relative z-10 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-6">
          <div>
            <p className="font-mono-tech text-xs text-[var(--accent)]">ACT 01 · CIRCUIT CHECKPOINTS</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-5xl">
              Turns 01 to 07 along the track
            </h2>
          </div>
          <p className="max-w-md text-sm text-[var(--ink-muted)]">
            As you scroll, the car tracks the circuit corners. Each checkpoint reveals a project, its scope, and what is verified.
          </p>
        </div>

        <div className="space-y-14 sm:space-y-20">
          {CIRCUIT_CHECKPOINTS.map((cp, index) => {
            const variant = cp.layoutVariant ?? 'left';
            const alignRight = variant === 'right';
            const isTelemetry = variant === 'telemetry';
            const isSplit = variant === 'split';
            const isActive = cp.id === activeTurnId;

            return (
              <motion.article
                key={cp.id}
                aria-current={isActive ? 'step' : undefined}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45 }}
                onViewportEnter={() => onActiveAccent(cp.accentHex)}
                onMouseEnter={() => onActiveAccent(cp.accentHex)}
                className={`grid gap-6 lg:grid-cols-12 ${alignRight ? '' : ''}`}
              >
                {/* Spacer column so the 3D F1 car remains clearly visible on the opposite side */}
                {alignRight && <div className="hidden lg:block lg:col-span-4" />}

                <div
                  className={`${
                    isSplit
                      ? 'lg:col-span-12'
                      : isTelemetry
                        ? 'lg:col-span-9'
                        : 'lg:col-span-8'
                  } editorial-surface rounded-sm p-6 transition-shadow duration-300 sm:p-8`}
                  style={{
                    borderTopWidth: '3px',
                    borderTopColor: cp.accentHex,
                    boxShadow: isActive ? `inset 0 0 0 1px ${cp.accentHex}` : undefined,
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
                    <div className="flex flex-wrap items-center gap-3 font-mono-tech text-xs">
                      <span className="font-bold" style={{ color: cp.accentHex }}>
                        {cp.turnLabel}
                      </span>
                      <span className="text-[var(--ink-muted)]">/</span>
                      <span className="text-[var(--ink)]">{cp.category}</span>
                      <span className="text-[var(--ink-muted)]">/</span>
                      <span className="text-[var(--ink-muted)]">{cp.status}</span>
                    </div>
                    <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                      Sector {String(index + 1).padStart(2, '0')} · {cp.language} · {cp.year}
                    </span>
                  </div>

                  <div className={`mt-5 grid gap-6 ${isSplit ? 'lg:grid-cols-12' : ''}`}>
                    <div className={isSplit ? 'lg:col-span-7' : ''}>
                      <h3 className="font-display text-2xl font-bold text-[var(--ink)] sm:text-3xl">
                        {cp.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[var(--ink-muted)]">
                        {cp.positioning}
                      </p>

                      {cp.recognition && (
                        <div className="mt-4 inline-flex items-start gap-2 rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--ink)]">
                          <Award className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                          <span>{cp.recognition}</span>
                        </div>
                      )}

                      <p className="mt-4 text-sm leading-relaxed text-[var(--ink)]">
                        {cp.description}
                      </p>
                    </div>

                    <div
                      className={`${
                        isSplit ? 'lg:col-span-5' : ''
                      } space-y-3 border-t border-[var(--border)] pt-4 ${
                        isSplit ? 'lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6' : ''
                      }`}
                    >
                      <div>
                        <div className="font-mono-tech text-[11px] text-[var(--ink-muted)]">PROBLEM</div>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--ink)]">{cp.problem}</p>
                      </div>
                      <div>
                        <div className="font-mono-tech text-[11px] text-[var(--ink-muted)]">CONTRIBUTION</div>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--ink)]">{cp.contribution}</p>
                      </div>
                      <div>
                        <div className="font-mono-tech text-[11px] text-[var(--ink-muted)]">VERIFIED SCOPE &amp; METRICS</div>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">{cp.evidenceNote}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {cp.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-sm border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono-tech text-[11px] text-[var(--ink)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={cp.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="OPEN"
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 font-mono-tech text-xs text-[var(--ink)] hover:border-[var(--ink)]"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>

                      {cp.liveUrl && (
                        <a
                          href={cp.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="OPEN"
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-sm bg-[var(--accent)] px-3 py-1.5 font-mono-tech text-xs font-semibold text-[var(--accent-ink)]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Live Demo</span>
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => onSelectProject(cp)}
                        data-cursor="VIEW"
                        className="inline-flex min-h-[38px] items-center gap-1 font-mono-tech text-xs text-[var(--ink)] hover:text-[var(--accent)] cursor-pointer"
                      >
                        <span>Full spec</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {!alignRight && !isSplit && !isTelemetry && <div className="hidden lg:block lg:col-span-4" />}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
