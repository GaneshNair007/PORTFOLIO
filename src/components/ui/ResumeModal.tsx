import { useEffect } from 'react';
import { X, Printer, Mail, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { ENGINEERING_FOCUS, GSOC_TARGETS, PROFILE, PROJECTS, TECH_STACK } from '../../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const flagshipSix = PROJECTS.slice(0, 6);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-[85] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="editorial-surface relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-lg p-6 text-[var(--ink)] shadow-2xl sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
          <span className="font-mono-tech text-xs text-[var(--accent)]">
            Curriculum Vitae
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[36px] items-center gap-2 rounded-sm bg-[var(--accent)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-ink)] cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume"
              className="flex min-h-[36px] min-w-[36px] items-center justify-center rounded-sm border border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <header className="border-b border-[var(--border)] pb-6">
          <h2 id="resume-modal-title" className="font-display text-3xl font-bold text-[var(--ink)]">
            {PROFILE.name}
          </h2>
          <p className="mt-1 text-base font-medium text-[var(--accent)]">{PROFILE.role}</p>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">{PROFILE.education}</p>
          <div className="mt-4 flex flex-wrap gap-4 text-xs text-[var(--ink-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" /> {PROFILE.location}
            </span>
            <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-1.5 hover:text-[var(--ink)]">
              <Mail className="h-3.5 w-3.5 text-[var(--accent)]" /> {PROFILE.email}
            </a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-[var(--ink)]">
              <GithubIcon className="h-3.5 w-3.5 text-[var(--accent)]" /> github.com/GaneshNair007
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-[var(--ink)]">
              <LinkedinIcon className="h-3.5 w-3.5 text-[var(--accent)]" /> LinkedIn
            </a>
          </div>
        </header>

        <section className="mt-6">
          <h3 className="font-mono-tech text-xs text-[var(--ink-muted)]">Summary</h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink)]">{PROFILE.intro}</p>
        </section>

        <section className="mt-6">
          <h3 className="font-mono-tech text-xs text-[var(--ink-muted)]">Technical Stack</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {TECH_STACK.map((row) => (
              <div key={row.group} className="rounded-sm border border-[var(--border)] bg-[var(--bg)] p-3">
                <div className="text-xs font-semibold text-[var(--ink)]">{row.group}</div>
                <div className="mt-1 text-xs text-[var(--ink-muted)]">{row.items.join(' · ')}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h3 className="font-mono-tech text-xs text-[var(--ink-muted)]">Selected Projects</h3>
          <div className="mt-3 space-y-3">
            {flagshipSix.map((p) => (
              <div key={p.id} className="rounded-sm border border-[var(--border)] bg-[var(--bg)] p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-semibold text-[var(--ink)]">
                    {p.title} <span className="text-xs font-normal text-[var(--ink-muted)]">({p.subtitle})</span>
                  </div>
                  <span className="font-mono-tech text-[11px] text-[var(--accent)]">{p.metricBadge}</span>
                </div>
                <p className="mt-1.5 text-xs text-[var(--ink-muted)]">{p.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <h3 className="font-mono-tech text-xs text-[var(--ink-muted)]">Engineering Focus</h3>
            <ul className="mt-2 space-y-1.5 text-xs text-[var(--ink-muted)]">
              {ENGINEERING_FOCUS.map((ep) => (
                <li key={ep.code}>
                  <strong className="text-[var(--ink)]">{ep.title}:</strong> {ep.tools}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-mono-tech text-xs text-[var(--ink-muted)]">Open Source Targets (GSoC 2027)</h3>
            <ul className="mt-2 space-y-1.5 text-xs text-[var(--ink-muted)]">
              {GSOC_TARGETS.map((t) => (
                <li key={t.org}>
                  <strong className="text-[var(--ink)]">{t.org}:</strong> {t.focus}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
