import { useEffect } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';
import type { ProjectEntry } from '../../data/portfolioData';

interface ProjectModalProps {
  project: ProjectEntry | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="story-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close project details">
          <X size={19} />
        </button>
        <div className="story-modal-top">
          <span>{project.category}</span>
          <span>{project.year} <i>·</i> {project.language}</span>
        </div>
        <h2 id="project-modal-title">{project.title}</h2>
        <p className="story-modal-subtitle">{project.subtitle}</p>
        <p className="story-modal-description">{project.description}</p>

        <div className="story-highlights">
          <h3>A few details</h3>
          {project.highlights.map((highlight, index) => (
            <div className="story-highlight" key={highlight}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <p>{highlight}</p>
            </div>
          ))}
        </div>

        <div className="story-stack">
          <span className="tiny-label">Built with</span>
          <div>{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
        </div>
        <div className="story-links">
          <a href={project.githubUrl} target="_blank" rel="noreferrer"><Github size={16} /> Browse the code <ArrowUpRight size={15} /></a>
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">See it live <ArrowUpRight size={15} /></a>}
        </div>
      </section>
    </div>
  );
}
