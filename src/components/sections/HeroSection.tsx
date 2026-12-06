import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Command } from 'lucide-react';
import { GithubIcon } from '../ui/BrandIcons';
import { PROFILE } from '../../data/portfolioData';

interface HeroSectionProps {
  onOpenCommand: () => void;
}

const TICKER_ITEMS = [
  'JARVIS 105-AGENT RUNTIME',
  'CORTEX CLOUD AUTOPILOT',
  'NAYAN YOLOV8 TRAFFIC VISION',
  'AGRIKAVACH INT8 MOBILENETV3',
  'VOSTOK SIH26031 GRADING',
  'VOXBENTO WEBRTC INTERPRETER',
  'QUANTUMRESCUE QAOA + CP-SAT',
  'AURA FASTMCP ASSESSOR',
  'CALMQUEUE LOCAL SLM',
];

export default function HeroSection({ onOpenCommand }: HeroSectionProps) {
  return (
    <section id="top" className="relative z-10 pt-28 pb-14 sm:pt-36 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-display text-5xl font-extrabold leading-[0.94] tracking-[-0.03em] text-[var(--ink)] sm:text-7xl lg:text-[5.5rem]"
            >
              <span className="block">{PROFILE.name}</span>
              <span className="mt-2 block text-4xl font-semibold tracking-[-0.02em] sm:text-6xl lg:text-[4.25rem]">
                <span className="font-serif-italic font-normal text-[var(--accent)]">builds systems</span>{' '}
                that hold up.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mt-7 max-w-2xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg"
            >
              {PROFILE.intro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#work"
                data-cursor="WORK"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-90"
              >
                <span>See selected work</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onOpenCommand}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 font-mono-tech text-xs text-[var(--ink)] transition-colors hover:border-[var(--ink)] cursor-pointer"
              >
                <Command className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>Quick jump (Ctrl+K)</span>
              </button>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="CODE"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
              >
                <GithubIcon className="h-4 w-4" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
              </a>
            </motion.div>
          </div>

          {/* Crisp above-the-fold portrait (fetchpriority="high", intrinsic dimensions) */}
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <div className="editorial-surface w-full max-w-[300px] rounded-sm p-3">
              <div className="aspect-square overflow-hidden bg-[var(--bg)]">
                <img
                  src={PROFILE.avatarUrl}
                  alt="Ganesh Nair portrait"
                  width={360}
                  height={360}
                  fetchPriority="high"
                  className="h-full w-full object-cover grayscale-[15%] contrast-105 transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-[var(--border)] pt-2.5 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                <span>{PROFILE.location}</span>
                <span>{PROFILE.coordinates}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Hairline metric ledger */}
        <div className="mt-14 grid grid-cols-2 border-t border-b border-[var(--border)] sm:grid-cols-4">
          {PROFILE.stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`py-5 ${
                idx < PROFILE.stats.length - 1 ? 'sm:border-r sm:border-[var(--border)] sm:pr-6' : ''
              } ${idx % 2 === 0 ? 'pr-4 border-r border-[var(--border)] sm:border-r' : 'pl-4 sm:pl-6'} ${
                idx >= 2 ? 'border-t border-[var(--border)] sm:border-t-0' : ''
              }`}
            >
              <div className="font-display text-2xl font-bold text-[var(--ink)] sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 font-mono-tech text-xs text-[var(--ink-muted)]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Single-line architectural ticker */}
        <div className="mt-6 overflow-hidden border-b border-[var(--border)] pb-6">
          <div className="animate-ticker flex items-center gap-10 whitespace-nowrap">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
              <span
                key={idx}
                className="font-mono-tech text-[11px] tracking-wider text-[var(--ink-muted)]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
