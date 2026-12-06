import { useState } from 'react';
import { Trophy, Maximize2 } from 'lucide-react';
import { ACHIEVEMENTS, type AchievementEntry } from '../../data/achievements';
import ImageLightbox from '../ui/ImageLightbox';

export default function PodiumSection() {
  const [preview, setPreview] = useState<{ title: string; subtitle: string; imageUrl: string } | null>(null);

  const openProof = (item: AchievementEntry) => {
    if (!item.imageUrl) return;
    setPreview({
      title: item.event,
      subtitle: `${item.result} · ${item.organizer} (${item.year})`,
      imageUrl: item.imageUrl,
    });
  };

  return (
    <section id="achievements" className="relative z-10 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-6">
          <div>
            <p className="font-mono-tech text-xs text-[var(--accent)]">THE PODIUM · RACE RECORD</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[var(--ink)] sm:text-5xl">
              Verified competition results &amp; selections
            </h2>
          </div>
          <p className="max-w-md text-xs text-[var(--ink-muted)] sm:text-sm">
            Distinguishes podium placements, ranked selections, special track selections, and workshop participation without inflating counts.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {ACHIEVEMENTS.map((item) => (
            <div
              key={item.id}
              className="editorial-surface rounded-sm p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-[var(--accent)]">
                    <Trophy className="h-3.5 w-3.5" />
                    <span>{item.result}</span>
                  </span>
                  <span className="rounded-sm border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                    {item.tier} · {item.year}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-[var(--ink)]">
                  {item.event}
                </h3>
                <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                  {item.organizer}
                  {item.project ? ` · Project: ${item.project}` : ''}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink)]">{item.detail}</p>
                {item.certificateId && (
                  <div className="mt-2 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                    Certificate ID: {item.certificateId}
                  </div>
                )}
              </div>

              {item.imageUrl && (
                <button
                  type="button"
                  onClick={() => openProof(item)}
                  data-cursor="VIEW"
                  className="group relative aspect-[16/9] w-full overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--bg)] text-left cursor-pointer"
                >
                  <img
                    src={item.imageUrl}
                    alt={`${item.event} proof`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-sm bg-[var(--bg)]/90 px-2.5 py-1 font-mono-tech text-[11px] text-[var(--ink)] border border-[var(--border)]">
                    <Maximize2 className="h-3 w-3 text-[var(--accent)]" />
                    <span>Inspect proof</span>
                  </span>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <ImageLightbox item={preview} onClose={() => setPreview(null)} />
    </section>
  );
}
