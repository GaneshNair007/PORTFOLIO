import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PERSONAL } from '../../data/personal';

interface StartingGridHeroProps {
  onOpenCommand: () => void;
}

export default function StartingGridHero({ onOpenCommand }: StartingGridHeroProps) {
  return (
    <section id="top" className="race-hero">
      <div className="race-hero__inner">
        <div className="race-hero__layout">
          <div className="race-hero__copy">
            <p className="race-hero__eyebrow">AI engineer in training <span>·</span> Pune, India</p>
            <h1 className="race-hero__title">
              Building<br />
              what&apos;s<br />
              <em>next.</em>
            </h1>
            <p className="race-hero__summary">
              I&apos;m {PERSONAL.name}, a B.Tech Artificial Intelligence &amp; Machine Learning student at {PERSONAL.institution}. I turn curious ideas into working systems, one deliberate lap at a time.
            </p>
            <div className="race-hero__actions">
              <a href="#work" className="race-hero__primary" data-cursor="VIEW">
                Explore the work <ArrowDown className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={onOpenCommand}
                className="race-hero__secondary cursor-pointer border-0 bg-transparent p-0"
              >
                Find your way <span className="font-mono-tech">⌘ K</span> <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="race-hero__portrait-wrap">
            <span className="race-hero__photo-index">Field note · 01</span>
            <figure className="race-hero__portrait">
              <img
                src={PERSONAL.media.ieeePhotoPath}
                alt="Ganesh Nair holding his IEEE Maharashtra Section award"
                width={431}
                height={581}
                fetchPriority="high"
                decoding="async"
              />
              <figcaption className="race-hero__portrait-caption">
                <span>IEEE Maharashtra Section<br />Innovation Fellowship</span>
                <span>2026</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      <div className="race-hero__chapter-strip" aria-label="Portfolio chapters">
        <div className="race-hero__chapter"><b>01</b><span>The circuit</span></div>
        <div className="race-hero__chapter"><b>02</b><span>Off track</span></div>
        <div className="race-hero__chapter"><b>03</b><span>Finish line</span></div>
      </div>
    </section>
  );
}
