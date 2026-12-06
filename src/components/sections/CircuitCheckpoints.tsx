import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import type { CSSProperties } from 'react';
import { GithubIcon } from '../ui/BrandIcons';
import { CIRCUIT_CHECKPOINTS, type ProjectEntry } from '../../data/projects';

interface CircuitCheckpointsProps {
  onSelectProject: (project: ProjectEntry) => void;
  onActiveAccent: (hex: string) => void;
}

export default function CircuitCheckpoints({ onSelectProject, onActiveAccent }: CircuitCheckpointsProps) {
  return (
    <section id="work" className="paper-section paper-section--texture relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 grid items-end gap-8 border-b border-[var(--rule)] pb-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="section-kicker">01 · The circuit · 8 project turns</p>
            <h2 className="section-heading mt-5">Built for the <em>next turn.</em></h2>
          </div>
          <p className="muted-copy max-w-lg pb-1 text-sm leading-relaxed text-[var(--ink-muted)] lg:col-span-4 lg:col-start-9">
            A selection of prototypes and shipped demos, with scope, contribution, and evidence kept in view. Scroll the course to follow the lap; open a case file for the full record.
          </p>
        </div>

        <div>
          {CIRCUIT_CHECKPOINTS.map((project, index) => {
            const reverse = index % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                onViewportEnter={() => onActiveAccent(project.accentHex)}
                className={`project-story${reverse ? ' project-story--reverse' : ''}`}
              >
                <div
                  className="project-story__visual"
                  style={{ '--project-accent': project.accentHex } as CSSProperties}
                  aria-label={`${project.turnLabel}: ${project.title} editorial project cover`}
                  role="img"
                >
                  <div className="project-story__visual-copy">
                    <div className="project-story__visual-index">
                      <span>{project.turnLabel}</span>
                      <span>{project.category}</span>
                    </div>
                    <p className="project-story__visual-title">{project.title}</p>
                    <span className="project-story__visual-note">Project file · {project.year}</span>
                  </div>
                </div>

                <div className="project-story__body">
                  <div className="project-story__meta">
                    <span>{project.turnLabel}</span>
                    <span>·</span>
                    <span>{project.status}</span>
                    <span>·</span>
                    <span>{project.language}</span>
                  </div>
                  <h3 className="project-story__title">{project.title}</h3>
                  <p className="project-story__positioning">{project.positioning}</p>
                  <p className="project-story__description">{project.description}</p>
                  <p className="project-story__recognition"><strong>My part:</strong> {project.contribution}</p>
                  {project.recognition && (
                    <p className="project-story__recognition"><strong>On the record:</strong> {project.recognition}</p>
                  )}
                  <div className="project-story__stack" aria-label="Technology used">
                    {project.stack.map((technology) => <span key={technology}>{technology}</span>)}
                  </div>
                  <div className="project-story__actions">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-link cursor-pointer border-0 bg-transparent p-0"
                    >
                      Case file <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                    <a className="text-link" href={project.githubUrl} target="_blank" rel="noopener noreferrer" data-cursor="OPEN">
                      <GithubIcon className="h-3.5 w-3.5" /> GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    {project.liveUrl && (
                      <a className="text-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer" data-cursor="OPEN">
                        <ExternalLink className="h-3.5 w-3.5" /> Live demo <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
