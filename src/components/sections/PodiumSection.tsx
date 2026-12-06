import { useState } from 'react';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { ACHIEVEMENTS, type AchievementEntry } from '../../data/achievements';
import ImageLightbox from '../ui/ImageLightbox';

export default function PodiumSection() {
  const [preview, setPreview] = useState<{ title: string; subtitle: string; imageUrl: string } | null>(null);
  const featured = ACHIEVEMENTS[0];

  const openProof = (item: AchievementEntry) => {
    if (!item.imageUrl) return;
    setPreview({
      title: item.event,
      subtitle: `${item.result} · ${item.organizer} (${item.year})`,
      imageUrl: item.imageUrl,
    });
  };

  if (!featured) return null;

  return (
    <section id="achievements" className="paper-section paper-section--texture relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-7 border-b border-[var(--rule)] pb-7">
          <p className="section-kicker">The race record · results, selections &amp; participation</p>
          <h2 className="section-heading mt-5">A few marks <em>along the way.</em></h2>
        </div>

        <div className="achievement-feature">
          <button
            type="button"
            onClick={() => openProof(featured)}
            className="achievement-feature__image group block w-full cursor-pointer border-0 p-0 text-left"
            aria-label={`View certificate photo for ${featured.event}`}
            data-cursor="VIEW"
          >
            <img src={featured.imageUrl} alt="Ganesh Nair holding his IEEE Maharashtra Section award" loading="lazy" />
            <span className="achievement-feature__caption">IEEE Maharashtra Section · 2026 <Maximize2 className="inline h-3.5 w-3.5" /></span>
          </button>
          <div>
            <span className="achievement-feature__result">Second place</span>
            <h3 className="achievement-feature__event">{featured.event}</h3>
            <p className="mt-3 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">{featured.organizer} · {featured.year}</p>
            <p className="achievement-feature__copy">{featured.detail}</p>
            <button type="button" onClick={() => openProof(featured)} className="text-link mt-5 cursor-pointer border-0 bg-transparent p-0">
              Inspect the photograph <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="achievement-ledger" aria-label="Additional achievements">
          {ACHIEVEMENTS.slice(1).map((item, index) => (
            <article className="achievement-row" key={item.id}>
              <span className="achievement-row__number">{String(index + 2).padStart(2, '0')}</span>
              <div>
                <h3 className="achievement-row__title">{item.event}</h3>
                <p className="achievement-row__detail">{item.organizer} · {item.year}{item.project ? ` · ${item.project}` : ''}</p>
              </div>
              <p className="achievement-row__result">{item.result}</p>
              {item.imageUrl ? (
                <button type="button" onClick={() => openProof(item)} className="achievement-row__proof cursor-pointer border-0 bg-transparent p-0" data-cursor="VIEW">
                  View proof <ArrowUpRight className="inline h-3 w-3" />
                </button>
              ) : <span aria-hidden="true" />}
            </article>
          ))}
        </div>
      </div>
      <ImageLightbox item={preview} onClose={() => setPreview(null)} />
    </section>
  );
}
