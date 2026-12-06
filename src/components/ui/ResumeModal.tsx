import { useEffect } from 'react';
import { ArrowUpRight, Mail, MapPin, Printer, X } from 'lucide-react';
import { PROFILE, PROJECTS, TECH_STACK } from '../../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="resume-modal" role="dialog" aria-modal="true" aria-labelledby="resume-title">
        <div className="resume-toolbar no-print">
          <span>Résumé / profile</span>
          <div>
            <button type="button" onClick={() => window.print()}><Printer size={15} /> Print</button>
            <button type="button" className="modal-close-inline" onClick={onClose} aria-label="Close résumé"><X size={18} /></button>
          </div>
        </div>

        <div className="resume-sheet">
          <header className="resume-header">
            <div>
              <span className="tiny-label">AI &amp; ML · Software development</span>
              <h2 id="resume-title">{PROFILE.name}</h2>
              <p>{PROFILE.role}</p>
            </div>
            <div className="resume-contact">
              <a href={'mailto:' + PROFILE.email}><Mail size={14} /> {PROFILE.email}</a>
              <span><MapPin size={14} /> {PROFILE.location}</span>
              <a href={PROFILE.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13} /></a>
            </div>
          </header>

          <section className="resume-block">
            <h3>Profile</h3>
            <p>{PROFILE.tagline}</p>
            <p>{PROFILE.education}</p>
          </section>

          <section className="resume-block">
            <h3>Selected work</h3>
            <div className="resume-projects">
              {PROJECTS.filter((project) => project.featured).slice(0, 5).map((project) => (
                <article key={project.id}>
                  <h4>{project.title}</h4>
                  <p>{project.subtitle}</p>
                  <span>{project.stack.slice(0, 4).join(' · ')}</span>
                </article>
              ))}
            </div>
          </section>

          <section className="resume-block">
            <h3>Tools</h3>
            <div className="resume-tools">
              {TECH_STACK.map((group) => (
                <p key={group.group}><strong>{group.group}</strong> — {group.items.join(' · ')}</p>
              ))}
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}
