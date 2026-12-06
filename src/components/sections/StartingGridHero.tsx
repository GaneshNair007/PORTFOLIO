import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PERSONAL } from '../../data/personal';

interface StartingGridHeroProps {
  onOpenCommand: () => void;
}

export default function StartingGridHero({ onOpenCommand }: StartingGridHeroProps) {
  return (
    <section id="top" className="race-hero">
      <div className="race-hero__scene" aria-hidden="true">
        <img
          src="https://images.unsplash.com/photo-1754240742742-5e1288a6ce50?fm=jpg&w=2200&q=84&fit=crop"
          alt=""
          fetchPriority="high"
          decoding="async"
        />
      </div>
      <div className="race-hero__inner">
        <div className="race-hero__layout">
          <div className="race-hero__copy">
            <p className="race-hero__eyebrow"><i aria-hidden="true" />{PERSONAL.location} <span>·</span> AI &amp; Machine Learning</p>
            <h1 className="race-hero__title">
              Ganesh<br />
              <em>Nair.</em>
            </h1>
            <p className="race-hero__summary">
              A builder at the intersection of AI, engineering, and ambitious ideas. One project, one turn, one better lap at a time.
            </p>
            <div className="race-hero__actions">
              <a href="#work" className="race-hero__primary" data-cursor="VIEW">
                Enter the work <ArrowDown className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={onOpenCommand}
                className="race-hero__secondary cursor-pointer border-0 bg-transparent p-0"
              >
                Quick navigation <span className="font-mono-tech">Ctrl / ⌘ K</span> <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="race-hero__side-note">
            <span>01 / 03</span>
            <p>Every turn<br />is a chance to<br /><em>build better.</em></p>
            <small>B.Tech · AI &amp; ML<br />Symbiosis Institute of Technology</small>
          </div>
        </div>
      </div>

      <div className="race-hero__chapter-strip" aria-label="Portfolio chapters">
        <div className="race-hero__chapter"><b>01</b><span>Work in motion</span></div>
        <div className="race-hero__chapter"><b>02</b><span>The race record</span></div>
        <div className="race-hero__chapter"><b>03</b><span>Beyond the track</span></div>
        <a className="race-hero__credit" href="https://unsplash.com/photos/race-car-on-track-with-crew-ZBuqZqCxvAY" target="_blank" rel="noreferrer">Race photograph · Unsplash ↗</a>
      </div>
    </section>
  );
}
