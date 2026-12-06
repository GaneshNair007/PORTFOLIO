import { useEffect } from 'react';
import { X, Printer, Mail, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { ENGINEERING_PILLARS, GSOC_TARGETS, PROFILE, PROJECTS, TECH_STACK } from '../../data/portfolioData';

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
      className="fixed inset-0 z-[85] flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-slate-700/70 bg-slate-950 p-6 text-slate-100 shadow-2xl sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <span className="font-mono-tech text-xs uppercase tracking-widest text-cyan-400">
            Structured Engineering Resume
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-3.5 py-2 text-xs font-semibold text-slate-950 transition-transform hover:scale-[1.02] cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Save / Print PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume"
              className="rounded-xl border border-slate-700 bg-slate-900 p-2 text-slate-300 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <header className="border-b border-slate-800 pb-6">
          <h2 id="resume-modal-title" className="font-display text-3xl font-bold text-white">
            {PROFILE.name}
          </h2>
          <p className="mt-1 text-base font-medium text-cyan-300">{PROFILE.role}</p>
          <p className="mt-1 text-sm text-slate-400">{PROFILE.education}</p>
          <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-cyan-400" /> {PROFILE.location}
            </span>
            <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-1.5 hover:text-cyan-300">
              <Mail className="h-3.5 w-3.5 text-cyan-400" /> {PROFILE.email}
            </a>
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-cyan-300">
              <GithubIcon className="h-3.5 w-3.5 text-cyan-400" /> github.com/GaneshNair007
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-cyan-300">
              <LinkedinIcon className="h-3.5 w-3.5 text-cyan-400" /> LinkedIn
            </a>
          </div>
        </header>

        <section className="mt-6">
          <h3 className="font-mono-tech text-xs uppercase tracking-widest text-cyan-400">
            Engineering Summary
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">{PROFILE.philosophy}</p>
        </section>

        <section className="mt-6">
          <h3 className="font-mono-tech text-xs uppercase tracking-widest text-cyan-400">
            Core Technical Stack
          </h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {TECH_STACK.map((row) => (
              <div key={row.group} className="rounded-xl border border-slate-800 bg-slate-900/50 p-3">
                <div className="text-xs font-semibold text-white">{row.group}</div>
                <div className="mt-1 text-xs text-slate-300">{row.items.join(' · ')}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h3 className="font-mono-tech text-xs uppercase tracking-widest text-cyan-400">
            Selected Systems & Flagship Projects
          </h3>
          <div className="mt-3 space-y-3">
            {flagshipSix.map((p) => (
              <div key={p.id} className="rounded-xl border border-slate-800 bg-slate-900/40 p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-semibold text-white">
                    {p.title} <span className="text-xs font-normal text-slate-400">— {p.subtitle}</span>
                  </div>
                  <span className="font-mono-tech text-[11px] text-cyan-300">{p.metricBadge}</span>
                </div>
                <p className="mt-1.5 text-xs text-slate-300">{p.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <h3 className="font-mono-tech text-xs uppercase tracking-widest text-cyan-400">
              Engineering Pillars
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs text-slate-300">
              {ENGINEERING_PILLARS.map((ep) => (
                <li key={ep.code}>
                  <strong className="text-white">{ep.title}:</strong> {ep.tags.join(', ')}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-mono-tech text-xs uppercase tracking-widest text-cyan-400">
              GSoC 2027 Target Organizations
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs text-slate-300">
              {GSOC_TARGETS.map((t) => (
                <li key={t.org}>
                  <strong className="text-white">{t.org}:</strong> {t.focus}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
