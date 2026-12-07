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
    <section id="achievements" className="relative z-10 bg-[var(--bg)] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-6">
          <div>
            <p className="font-mono-tech text-xs font-semibold text-[var(--accent)]">
              THE PODIUM · RACE RECORD
            </p>
            <h2 className="mt-2 font-display text-4xl font-extrabold uppercase text-[var(--ink)] sm:text-6xl">
              Verified competition results &amp; selections
            </h2>
          </div>
          <p className="max-w-md text-xs text-[var(--ink-muted)] sm:text-sm">
            Distinguishes podium placements, ranked selections, special track selections, and workshop participation without inflating counts.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {ACHIEVEMENTS.map((item, idx) => (
            <div
              key={item.id}
              className="editorial-surface group rounded-sm p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors hover:border-[var(--accent)]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-sm bg-[#d1ff00] px-2.5 py-1 font-mono-tech text-[11px] font-bold text-[#0e0e10]">
                    <Trophy className="h-3.5 w-3.5" />
                    <span>{item.result}</span>
                  </span>
                  <span className="rounded-sm border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                    #{String(idx + 1).padStart(2, '0')} · {item.tier} · {item.year}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-extrabold uppercase text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                  {item.event}
                </h3>
                <p className="mt-1 text-xs text-[var(--ink-muted)]">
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
                  className="group/img relative aspect-[16/9] w-full overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--bg)] text-left cursor-pointer"
                >
                  <img
                    src={item.imageUrl}
                    alt={`${item.event} proof`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover/img:scale-[1.03]"
                  />
                  <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-sm bg-[#0e0e10]/90 px-2.5 py-1 font-mono-tech text-[11px] text-[#d1ff00] border border-[#d1ff00]/40">
                    <Maximize2 className="h-3 w-3" />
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
