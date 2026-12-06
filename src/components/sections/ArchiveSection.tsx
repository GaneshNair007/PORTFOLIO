import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectEntry } from '../../data/portfolioData';

interface ArchiveSectionProps {
  onSelectProject: (project: ProjectEntry) => void;
}

const CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'AI & Agents',
  'Computer Vision',
  'Full-Stack & Cloud',
  'Quantum & Security',
  'ML & Data Science',
  'C & Foundations',
];

export default function ArchiveSection({ onSelectProject }: ArchiveSectionProps) {
  const [category, setCategory] = useState<'All' | ProjectCategory>('All');
  const [query, setQuery] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === '/' && !(event.target instanceof HTMLInputElement) && !(event.target instanceof HTMLTextAreaElement)) {
        event.preventDefault();
        searchRef.current?.focus();
      }
      if (event.key === 'Escape' && document.activeElement === searchRef.current) {
        searchRef.current?.blur();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCategory = category === 'All' || project.category === category;
      const haystack = [project.title, project.name, project.description, project.category, ...project.stack]
        .join(' ')
        .toLowerCase();
      return matchesCategory && (!normalized || haystack.includes(normalized));
    });
  }, [category, query]);

  return (
    <section id="archive" className="archive-section">
      <div className="section-wrap">
        <div className="section-kicker section-kicker-light">
          <span>03</span>
          <span>Open tabs, side quests &amp; other good ideas</span>
        </div>
        <div className="archive-heading-row">
          <div>
            <h2 className="display-heading archive-heading">The <em>archive.</em></h2>
            <p className="archive-intro">A growing collection of things built, learned, and set in motion.</p>
          </div>
          <label className="archive-search">
            <Search size={17} />
            <span className="visually-hidden">Search projects</span>
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Find a project"
            />
            <kbd>/</kbd>
          </label>
        </div>

        <div className="archive-filters" aria-label="Filter projects by category">
          {CATEGORIES.map((item) => (
            <button
              type="button"
              key={item}
              className={category === item ? 'filter-pill filter-active' : 'filter-pill'}
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="archive-count">
          <span>{String(filtered.length).padStart(2, '0')} projects</span>
          <span>Click a title to open the notes</span>
        </div>

        {filtered.length ? (
          <div className="archive-list">
            {filtered.map((project, index) => (
              <article className="archive-row" key={project.id}>
                <span className="archive-number">{String(index + 1).padStart(2, '0')}</span>
                <div className="archive-project">
                  <button type="button" onClick={() => onSelectProject(project)}>{project.title}</button>
                  <p>{project.subtitle}</p>
                </div>
                <span className="archive-category">{project.category}</span>
                <span className="archive-language">{project.language} <i>·</i> {project.year}</span>
                <div className="archive-row-actions">
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" aria-label={'View ' + project.name + ' source on GitHub'}>
                    GitHub <ArrowUpRight size={14} />
                  </a>
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer">Live <ArrowUpRight size={14} /></a>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="archive-empty">
            <p>Nothing here yet. Try a different search.</p>
            <button type="button" onClick={() => { setCategory('All'); setQuery(''); }}>Clear filters</button>
          </div>
        )}
      </div>
    </section>
  );
}
