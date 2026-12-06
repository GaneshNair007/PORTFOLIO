import { ArrowUpRight, Wrench } from 'lucide-react';
import { GithubIcon } from '../ui/BrandIcons';
import { GARAGE_PROJECTS } from '../../data/projects';

export default function GarageSection() {
  return (
    <section id="garage" className="olive-section relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-end gap-7 border-b border-white/20 pb-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="section-kicker">The garage · work in progress</p>
            <h2 className="section-heading mt-5">Still in the <em>making.</em></h2>
          </div>
          <p className="muted-copy max-w-md text-sm leading-relaxed lg:col-span-4 lg:col-start-9">
            These are active builds. Their status stays visible while the ideas are still taking shape.
          </p>
        </div>

        <div className="garage-list mt-4">
          {GARAGE_PROJECTS.map((project, index) => (
            <article className="garage-entry" key={project.id}>
              <span className="garage-entry__number">0{index + 1}</span>
              <div>
                <p className="garage-entry__status"><Wrench className="h-3.5 w-3.5" /> {project.status}</p>
                <h3 className="garage-entry__title">{project.title}</h3>
                <p className="garage-entry__summary">{project.summary}</p>
                <div className="garage-entry__focus">{project.plannedFocus.map((focus) => <span key={focus}>{focus}</span>)}</div>
              </div>
              {project.githubUrl ? (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="garage-entry__link" data-cursor="OPEN">
                  <GithubIcon className="h-4 w-4" /> Repository <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : <span />}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
