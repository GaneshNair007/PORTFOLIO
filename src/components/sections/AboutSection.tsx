import { useState } from 'react';
import { ImagePlus } from 'lucide-react';
import { ENGINEERING_FOCUS, PHOTO_SLOTS, PROFILE, TECH_STACK } from '../../data/portfolioData';

function PhotoFrame({
  label,
  caption,
  src,
  localDropPath,
}: {
  label: string;
  caption: string;
  src: string;
  localDropPath: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const resolvedSrc = src || `/${localDropPath.replace(/^public\//, '')}`;
  const showImage = Boolean(src) || !imgFailed;

  return (
    <figure className="editorial-surface rounded-sm p-3">
      <div className="aspect-[4/3] overflow-hidden bg-[var(--bg)]">
        {showImage ? (
          <img
            src={resolvedSrc}
            alt={label}
            width={480}
            height={360}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
            <ImagePlus className="h-5 w-5 text-[var(--accent)]" />
            <span className="mt-2 text-xs font-semibold text-[var(--ink)]">{label}</span>
            <code className="mt-1 font-mono-tech text-[11px] text-[var(--ink-muted)]">
              {localDropPath}
            </code>
          </div>
        )}
      </div>
      <figcaption className="mt-2.5 text-xs text-[var(--ink-muted)]">{caption}</figcaption>
    </figure>
  );
}

export default function AboutSection() {
  return (
    <section id="practice" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left sticky editorial narrative */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
            <p className="font-mono-tech text-xs text-[var(--accent)]">Engineering practice</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
              Tests first, honest telemetry, no silent guesses.
            </h2>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
              {PROFILE.storyParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Right asymmetric spec rows */}
          <div className="lg:col-span-7 space-y-12">
            <div className="border-t border-[var(--border)]">
              {ENGINEERING_FOCUS.map((item) => (
                <div
                  key={item.code}
                  className="border-b border-[var(--border)] py-6 grid gap-3 sm:grid-cols-12"
                >
                  <div className="font-mono-tech text-xs text-[var(--accent)] sm:col-span-2">
                    {item.code}
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-lg font-bold text-[var(--ink)]">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                      {item.detail}
                    </p>
                    <div className="mt-3 font-mono-tech text-xs text-[var(--ink)]">{item.tools}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Stack ledger */}
            <div>
              <h3 className="font-mono-tech text-xs text-[var(--ink-muted)]">Tools used in shipped repos</h3>
              <div className="mt-4 grid gap-6 sm:grid-cols-2">
                {TECH_STACK.map((group) => (
                  <div key={group.group} className="border-t border-[var(--border)] pt-3">
                    <div className="text-sm font-semibold text-[var(--ink)]">{group.group}</div>
                    <p className="mt-1.5 font-mono-tech text-xs leading-relaxed text-[var(--ink-muted)]">
                      {group.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Photo frames */}
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-xl font-bold text-[var(--ink)]">Photos</h3>
                <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                  Drop JPG or PNG files into public/photos/
                </span>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {PHOTO_SLOTS.map((slot) => (
                  <PhotoFrame key={slot.id} {...slot} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
