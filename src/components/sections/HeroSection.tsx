import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, FileText, MapPin, Sparkles } from 'lucide-react';
import { GithubIcon } from '../ui/BrandIcons';
import { PROFILE } from '../../data/portfolioData';

interface HeroSectionProps {
  onOpenResume: () => void;
}

const MARQUEE_ITEMS = [
  'JARVIS · 105-AGENT OS',
  'CORTEX CLOUD AUTOPILOT',
  'NAYAN · YOLOv8 URBAN VISION',
  'AGRIKAVACH · INT8 EDGE AI',
  'VOSTOK · SIH26031 GRADING',
  'VOXBENTO · WEBRTC INTERPRETATION',
  'QUANTUMRESCUE · QAOA + CP-SAT',
  'AURA · FASTMCP ASSESSOR',
  'CALMQUEUE · LOCAL SLM',
  'CARBONERRA · WEB SUSTAINABILITY',
];

export default function HeroSection({ onOpenResume }: HeroSectionProps) {
  return (
    <section id="top" className="relative z-10 pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Immediate plain-HTML above-the-fold content for fast LCP & SEO */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex flex-wrap items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1.5 font-mono-tech text-xs text-cyan-300"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>AI Systems Architect · B.Tech AI &amp; ML @ SIT Pune</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="mt-6 font-display text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl"
            >
              <span className="block">Ganesh</span>
              <span className="text-kinetic block">Nair.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              {PROFILE.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                data-cursor="EXPLORE"
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-xl shadow-cyan-500/25 transition-transform hover:scale-[1.03]"
              >
                <span>Explore Flagships</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href="#archive"
                data-cursor="ARCHIVE"
                className="glass-panel inline-flex items-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <span>All 25 Repos</span>
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                data-cursor="CV"
                className="glass-panel inline-flex items-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold text-slate-200 transition-colors hover:border-violet-400/50 hover:text-violet-300 cursor-pointer"
              >
                <FileText className="h-4 w-4" />
                <span>Resume</span>
              </button>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                data-cursor="GITHUB"
                aria-label="Open GitHub profile"
                className="glass-panel inline-flex items-center gap-1.5 rounded-2xl px-4 py-3.5 text-sm font-medium text-slate-300 transition-colors hover:border-slate-500 hover:text-white"
              >
                <GithubIcon className="h-4 w-4" />
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4"
            >
              {PROFILE.heroMetrics.map((m) => (
                <div key={m.label} className="glass-panel rounded-2xl px-4 py-3">
                  <div className="font-display text-xl font-bold text-white sm:text-2xl">
                    {m.value}
                  </div>
                  <div className="mt-0.5 font-mono-tech text-[11px] text-slate-400">
                    {m.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right side HUD card framing portrait alongside the 3D scene */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 flex lg:justify-end"
          >
            <div className="glass-panel relative w-full max-w-sm rounded-3xl p-4 sm:p-5">
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
                <span className="font-mono-tech text-[11px] uppercase tracking-wider text-cyan-300">
                  SYS // {PROFILE.handle}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  ONLINE
                </span>
              </div>

              <div className="relative mt-4 overflow-hidden rounded-2xl border border-slate-700/70 bg-slate-900/70">
                <img
                  src={PROFILE.avatarUrl}
                  alt="Ganesh Nair portrait"
                  width={400}
                  height={400}
                  className="aspect-square w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent p-4">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-white">
                    <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                    <span>{PROFILE.location}</span>
                  </div>
                  <div className="mt-0.5 font-mono-tech text-[11px] text-slate-300">
                    Symbiosis Institute of Technology
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 font-mono-tech text-[11px]">
                <div className="rounded-xl border border-slate-800 bg-slate-900/60 px-3 py-2 text-slate-300">
                  <span className="block text-slate-500">PRIMARY STACK</span>
                  <span className="text-cyan-300">Python · PyTorch · TS</span>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/60 px-3 py-2 text-slate-300">
                  <span className="block text-slate-500">3D ENGINE</span>
                  <span className="text-violet-300">R3F · GLSL · GSAP</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Kinetic Marquee Banner */}
        <div className="glass-panel mt-14 overflow-hidden rounded-2xl py-3">
          <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-4 font-mono-tech text-xs tracking-widest text-slate-300"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
