import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, MoveUpRight } from 'lucide-react';
import { GithubIcon } from '../ui/BrandIcons';
import { PROJECTS, type ProjectEntry } from '../../data/portfolioData';

interface FeaturedProjectsProps {
  onSelectProject: (project: ProjectEntry) => void;
}

function ProjectArtwork({ project, index }: { project: ProjectEntry; index: number }) {
  const accentClass = 'artwork-' + project.accent;
  const initial = project.name.trim().charAt(0).toUpperCase();

  return (
    <div className={'project-artwork ' + accentClass} aria-hidden="true">
      <span className="artwork-index">{String(index + 1).padStart(2, '0')} / FIELD NOTE</span>
      <div className="artwork-sun" />
      <div className="artwork-orbit artwork-orbit-one" />
      <div className="artwork-orbit artwork-orbit-two" />
      <div className="artwork-shape">
        <span>{initial}</span>
      </div>
      <div className="artwork-orbit artwork-orbit-three" />
      <span className="artwork-type">{project.category}</span>
      <span className="artwork-word">{project.name}</span>
      <span className="artwork-spark artwork-spark-one">✳</span>
      <span className="artwork-spark artwork-spark-two">✴</span>
    </div>
  );
}

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: ProjectEntry;
  index: number;
  onSelect: (project: ProjectEntry) => void;
}) {
  return (
    <motion.article
      className={'project-card project-card-' + index}
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: (index % 2) * 0.1 }}
    >
      <button className="project-art-button" type="button" onClick={() => onSelect(project)} aria-label={'Read about ' + project.title}>
        <ProjectArtwork project={project} index={index} />
      </button>
      <div className="project-card-copy">
        <div className="project-meta">
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>
        <div className="project-title-row">
          <button type="button" onClick={() => onSelect(project)} className="project-title-button">
            <h3>{project.title}</h3>
          </button>
          <button type="button" className="project-open" onClick={() => onSelect(project)} aria-label={'Open ' + project.title}>
            <MoveUpRight size={19} />
          </button>
        </div>
        <p className="project-subtitle">{project.subtitle}</p>
        <p className="project-description">{project.description}</p>
        <div className="project-card-foot">
          <div className="project-tech">
            {project.stack.slice(0, 3).map((item) => <span key={item}>{item}</span>)}
          </div>
          <div className="project-card-links">
            <a href={project.githubUrl} target="_blank" rel="noreferrer" aria-label={'View ' + project.name + ' on GitHub'}>
              <GithubIcon className="h-4 w-4" /> Code
            </a>
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer">
                Live <ArrowUpRight size={14} />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function FeaturedProjects({ onSelectProject }: FeaturedProjectsProps) {
  const featured = PROJECTS.filter((project) => project.featured).slice(0, 4);

  return (
    <section id="projects" className="projects-section section-paper">
      <div className="section-wrap">
        <div className="section-kicker">
          <span>02</span>
          <span>A few things I’ve been making</span>
        </div>
        <div className="projects-heading-row">
          <h2 className="display-heading">Little worlds.<br /><em>Real problems.</em></h2>
          <p className="projects-intro">
            A handful of experiments and tools, each with its own corner of the world to explore.
          </p>
        </div>

        <div className="projects-grid">
          {featured.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelect={onSelectProject}
            />
          ))}
        </div>

        <a className="archive-nudge" href="#archive">
          There’s more where that came from <span>{PROJECTS.length} projects</span>
          <ArrowDownRight size={18} />
        </a>
      </div>
    </section>
  );
}
