import { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, Cpu, ImagePlus, ShieldCheck } from 'lucide-react';
import { ENGINEERING_PILLARS, PHOTO_SLOTS, PROFILE, TECH_STACK } from '../../data/portfolioData';

function PhotoSlotCard({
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
    <div className="glass-panel glass-panel-hover overflow-hidden rounded-2xl p-3">
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-slate-800 bg-slate-900/80">
        {showImage ? (
          <img
            src={resolvedSrc}
            alt={label}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-5 text-center">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-dashed border-cyan-400/40 bg-cyan-500/10 text-cyan-300">
              <ImagePlus className="h-5 w-5" />
            </div>
            <p className="mt-3 text-xs font-semibold text-white">{label}</p>
            <p className="mt-1 font-mono-tech text-[11px] text-slate-400">{localDropPath}</p>
          </div>
        )}
        <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-slate-950/80 px-2.5 py-1 font-mono-tech text-[10px] text-cyan-300 backdrop-blur-sm">
          <Camera className="h-3 w-3" />
          {label}
        </span>
      </div>
      <p className="mt-2.5 px-1 text-xs text-slate-300">{caption}</p>
    </div>
  );
}

export default function AboutSection() {
  return (
    <section id="about" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <span className="font-mono-tech text-xs uppercase tracking-widest text-cyan-400">
            01 // Engineering DNA
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Built for verifiable execution, not hype.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            {PROFILE.education}. {PROFILE.philosophy}
          </p>
        </div>

        {/* 4 Engineering Pillars */}
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {ENGINEERING_PILLARS.map((pillar, i) => (
            <motion.article
              key={pillar.code}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-xs font-semibold text-cyan-400">
                  PILLAR // {pillar.code}
                </span>
                <ShieldCheck className="h-4 w-4 text-emerald-400/80" />
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-white">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{pillar.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {pillar.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-slate-700/70 bg-slate-900/70 px-2.5 py-1 font-mono-tech text-[11px] text-slate-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Technical Stack Matrix */}
        <div className="glass-panel mt-10 rounded-3xl p-6 sm:p-8">
          <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-violet-300">
            <Cpu className="h-4 w-4" />
            <span>Technical Stack &amp; Tooling</span>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TECH_STACK.map((group) => (
              <div key={group.group}>
                <h3 className="text-sm font-semibold text-white">{group.group}</h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-slate-700/70 bg-slate-950/60 px-2.5 py-1 font-mono-tech text-[11px] text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Personal Photos & Custom Photo Drop-In Gallery */}
        <div className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-widest text-emerald-400">
                Visual Frames // Photo Slots
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">
                In the Lab &amp; On Stage
              </h3>
            </div>
            <p className="font-mono-tech text-xs text-slate-400">
              Drop photos into <code className="text-cyan-300">public/photos/</code> anytime to populate slots automatically.
            </p>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            {PHOTO_SLOTS.map((slot) => (
              <PhotoSlotCard key={slot.id} {...slot} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
