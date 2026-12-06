import { useEffect } from 'react';
import { X, Printer, Mail, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { PERSONAL } from '../../data/personal';
import { CIRCUIT_CHECKPOINTS, GARAGE_PROJECTS } from '../../data/projects';
import { ACHIEVEMENTS } from '../../data/achievements';
import { CERTIFICATIONS } from '../../data/certifications';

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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-[85] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="editorial-surface relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-sm p-6 text-[var(--ink)] shadow-2xl sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
          <span className="font-mono-tech text-xs text-[var(--accent)]">
            ATS Resume &amp; Verified Record
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[36px] items-center gap-2 rounded-sm bg-[var(--accent)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-ink)] cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Save / Print PDF</span>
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
            {PERSONAL.name}
          </h2>
          <p className="mt-1 text-base font-medium text-[var(--accent)]">{PERSONAL.subRole}</p>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">
            {PERSONAL.institution} · {PERSONAL.degreeWindow} · {PERSONAL.leadership}
          </p>
          <div className="mt-4 flex flex-wrap gap-4 text-xs text-[var(--ink-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" /> {PERSONAL.location}
            </span>
            <a href={`mailto:${PERSONAL.email}`} className="inline-flex items-center gap-1.5 hover:text-[var(--ink)]">
              <Mail className="h-3.5 w-3.5 text-[var(--accent)]" /> {PERSONAL.email}
            </a>
            <a href={PERSONAL.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-[var(--ink)]">
              <GithubIcon className="h-3.5 w-3.5 text-[var(--accent)]" /> github.com/GaneshNair007
            </a>
            <a href={PERSONAL.linkedinUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-[var(--ink)]">
              <LinkedinIcon className="h-3.5 w-3.5 text-[var(--accent)]" /> LinkedIn
            </a>
          </div>
        </header>

        <section className="mt-6">
          <h3 className="font-mono-tech text-xs text-[var(--ink-muted)]">Independent Skills Foundation</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {PERSONAL.independentSkills.map((grp) => (
              <div key={grp.group} className="rounded-sm border border-[var(--border)] bg-[var(--bg)] p-3">
                <div className="text-xs font-semibold text-[var(--ink)]">{grp.group}</div>
                <div className="mt-1.5 space-y-1 text-xs text-[var(--ink-muted)]">
                  {grp.items.map((it) => (
                    <div key={it.name}>
                      {it.name} ({it.level})
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-2 text-xs text-[var(--ink-muted)]">{PERSONAL.aiAssistedWorkflowNote}</p>
        </section>

        <section className="mt-6">
          <h3 className="font-mono-tech text-xs text-[var(--ink-muted)]">Featured Projects</h3>
          <div className="mt-3 space-y-2.5">
            {CIRCUIT_CHECKPOINTS.map((p) => (
              <div key={p.id} className="rounded-sm border border-[var(--border)] bg-[var(--bg)] p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-semibold text-[var(--ink)]">
                    {p.title} <span className="text-xs font-normal text-[var(--ink-muted)]">({p.status})</span>
                  </div>
                  <span className="font-mono-tech text-[11px] text-[var(--accent)]">{p.stack.slice(0, 4).join(' · ')}</span>
                </div>
                <p className="mt-1 text-xs text-[var(--ink-muted)]">{p.description}</p>
                <p className="mt-1 text-[11px] text-[var(--ink-muted)]">{p.evidenceNote}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <h3 className="font-mono-tech text-xs text-[var(--ink-muted)]">Competitive Achievements</h3>
            <ul className="mt-2 space-y-1.5 text-xs text-[var(--ink-muted)]">
              {ACHIEVEMENTS.slice(0, 6).map((a) => (
                <li key={a.id}>
                  <strong className="text-[var(--ink)]">{a.event}:</strong> {a.result}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-mono-tech text-xs text-[var(--ink-muted)]">In Development &amp; Credentials</h3>
            <ul className="mt-2 space-y-1.5 text-xs text-[var(--ink-muted)]">
              {GARAGE_PROJECTS.map((g) => (
                <li key={g.id}>
                  <strong className="text-[var(--ink)]">{g.title}:</strong> {g.status}
                </li>
              ))}
              <li>
                <strong className="text-[var(--ink)]">Verified Certificates:</strong> {CERTIFICATIONS.length} LinkedIn-listed credentials across IBM, Infosys, Microsoft, McKinsey, HackerRank, Simplilearn, Be10x.
              </li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
