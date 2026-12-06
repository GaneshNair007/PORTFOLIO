import { ArrowUpRight, FileText, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons';
import { PERSONAL } from '../../data/personal';

interface FinishLineSectionProps {
  onOpenResume: () => void;
}

export default function FinishLineSection({ onOpenResume }: FinishLineSectionProps) {
  return (
    <section id="contact" className="finish-line relative z-10 px-5 pb-9 pt-16 sm:px-8 sm:pt-24">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-7 flex items-center justify-between border-y border-[var(--rule)] py-3 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          <span>03 · The finish line</span>
          <span>Pune, India · {PERSONAL.degreeWindow}</span>
        </div>

        <p className="section-kicker">AI engineer in training · Symbiosis Institute of Technology</p>
        <h2 className="finish-line__name mt-8" aria-label={PERSONAL.name}>{PERSONAL.name}</h2>

        <div className="mt-10 flex flex-col justify-between gap-8 border-t border-[var(--rule)] pt-6 lg:flex-row lg:items-end">
          <div>
            <p className="max-w-2xl font-serif-italic text-3xl leading-[1.05] text-[#737d45] sm:text-5xl">
              {PERSONAL.closingStatement}
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--ink-muted)]">
              B.Tech Artificial Intelligence &amp; Machine Learning · {PERSONAL.institution}.
            </p>
          </div>

          <div className="finish-line__links">
            <a href={PERSONAL.linkedinUrl} target="_blank" rel="noopener noreferrer" data-cursor="OPEN">
              <LinkedinIcon className="h-4 w-4" /> LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a href={PERSONAL.githubUrl} target="_blank" rel="noopener noreferrer" data-cursor="OPEN">
              <GithubIcon className="h-4 w-4" /> GitHub <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a href={`mailto:${PERSONAL.email}`}>
              <Mail className="h-4 w-4" /> Email <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button type="button" onClick={onOpenResume} className="inline-flex min-h-[2.7rem] items-center gap-2 border-0 bg-transparent p-0 font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--ink)] hover:text-[#68753d]">
              <FileText className="h-4 w-4" /> Résumé
            </button>
          </div>
        </div>

        <footer className="mt-10 flex flex-wrap justify-between gap-3 border-t border-[var(--rule)] pt-4 font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
          <span>Ganesh Nair · {PERSONAL.headlineTitle}</span>
          <a href="#top" className="text-[var(--ink-muted)] no-underline hover:text-[var(--ink)]">Back to the grid ↑</a>
        </footer>
      </div>
    </section>
  );
}
