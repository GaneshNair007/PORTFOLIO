import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowUpRight, Award } from 'lucide-react';
import { GithubIcon } from '../ui/BrandIcons';
import { CIRCUIT_CHECKPOINTS, type ProjectEntry } from '../../data/projects';

interface CircuitCheckpointsProps {
  onSelectProject: (project: ProjectEntry) => void;
  onActiveAccent: (hex: string) => void;
}

export default function CircuitCheckpoints({
  onSelectProject,
  onActiveAccent,
}: CircuitCheckpointsProps) {
  const [activeTurnId, setActiveTurnId] = useState(CIRCUIT_CHECKPOINTS[0]?.id ?? '');

  return (
    <section id="work" className="relative z-10 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-6">
          <div>
            <p className="font-mono-tech text-xs font-semibold text-[var(--accent)]">
              ACT 01 · ON TRACK · CIRCUIT CHECKPOINTS
            </p>
            <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight text-[var(--ink)] sm:text-6xl">
              Turns 01 to 07 along the track
            </h2>
          </div>
          <p className="max-w-md text-sm text-[var(--ink-muted)]">
            Scroll to drive the Carbon-Volt F1 car through each corner, or jump straight to a sector checkpoint below.
          </p>
        </div>

        {/* Interactive Sector Jump Strip (Lando Telemetry Bar) */}
        <div className="mb-12 flex flex-wrap gap-2">
          {CIRCUIT_CHECKPOINTS.map((cp) => {
            const isActive = activeTurnId === cp.id;
            return (
              <a
                key={cp.id}
                href={`#checkpoint-${cp.id}`}
                onClick={() => {
                  setActiveTurnId(cp.id);
                  onActiveAccent(cp.accentHex);
                }}
                className={`inline-flex min-h-[38px] items-center gap-2 rounded-sm border px-3 py-1.5 font-mono-tech text-xs transition-colors ${
                  isActive
                    ? 'border-[#d1ff00] bg-[#d1ff00] font-bold text-[#0e0e10]'
                    : 'border-[var(--border)] bg-[var(--surface)]/90 text-[var(--ink-muted)] hover:border-[#d1ff00] hover:text-[var(--ink)]'
                }`}
              >
                <span>{cp.turnLabel}</span>
                <span className="hidden sm:inline opacity-80">· {cp.title.split(' (')[0]}</span>
              </a>
            );
          })}
        </div>

        <div className="space-y-14 sm:space-y-20">
          {CIRCUIT_CHECKPOINTS.map((cp, index) => {
            const variant = cp.layoutVariant ?? 'left';
            const alignRight = variant === 'right';
            const isTelemetry = variant === 'telemetry';
            const isSplit = variant === 'split';

            return (
              <motion.article
                id={`checkpoint-${cp.id}`}
                key={cp.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
                onViewportEnter={() => {
                  setActiveTurnId(cp.id);
                  onActiveAccent(cp.accentHex);
                }}
                onMouseEnter={() => {
                  setActiveTurnId(cp.id);
                  onActiveAccent(cp.accentHex);
                }}
                className="grid gap-6 lg:grid-cols-12 scroll-mt-24"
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
                  } editorial-surface rounded-sm p-6 backdrop-blur-md sm:p-8 transition-colors hover:border-[var(--accent)]/60`}
                  style={{ borderTopWidth: '3px', borderTopColor: cp.accentHex }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
                    <div className="flex flex-wrap items-center gap-3 font-mono-tech text-xs">
                      <span
                        className="rounded-sm px-2 py-0.5 font-bold text-[#0e0e10]"
                        style={{ backgroundColor: '#d1ff00' }}
                      >
                        {cp.turnLabel}
                      </span>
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
                      <h3 className="font-display text-3xl font-extrabold uppercase text-[var(--ink)] sm:text-4xl">
                        {cp.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[var(--ink-muted)]">
                        {cp.positioning}
                      </p>

                      {cp.recognition && (
                        <div className="mt-4 inline-flex items-start gap-2 rounded-sm border border-[var(--accent)]/35 bg-[var(--accent)]/10 px-3 py-2 text-xs text-[var(--ink)]">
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
                        <div className="font-mono-tech text-[11px] font-semibold text-[var(--accent)]">PROBLEM</div>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--ink)]">{cp.problem}</p>
                      </div>
                      <div>
                        <div className="font-mono-tech text-[11px] font-semibold text-[var(--accent)]">CONTRIBUTION</div>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--ink)]">{cp.contribution}</p>
                      </div>
                      <div>
                        <div className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                          VERIFIED SCOPE &amp; METRICS
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                          {cp.evidenceNote}
                        </p>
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
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 font-mono-tech text-xs text-[var(--ink)] hover:border-[var(--accent)]"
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
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-sm bg-[#d1ff00] px-3 py-1.5 font-mono-tech text-xs font-bold text-[#0e0e10]"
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
