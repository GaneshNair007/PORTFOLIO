import { useState } from 'react';
import { Menu, X, Box, Layers, FileText, Sparkles } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';

interface NavbarProps {
  enable3D: boolean;
  onToggle3D: () => void;
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Archive (25)', href: '#archive' },
  { label: 'GSoC 2027', href: '#gsoc' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ enable3D, onToggle3D, onOpenResume }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="no-print fixed top-4 left-0 right-0 z-50 px-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className="glass-panel mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 sm:px-5"
      >
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/25 via-violet-500/25 to-emerald-400/25 border border-cyan-400/30 font-mono-tech text-xs text-cyan-300 transition-transform duration-300 group-hover:scale-105">
            GN
          </span>
          <span className="hidden sm:inline font-display tracking-wide">{PROFILE.name}</span>
          <span className="hidden lg:inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono-tech text-[11px] text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            SIT Pune · GSoC ’27
          </span>
        </a>

        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-xl px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-white/8 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggle3D}
            aria-label={enable3D ? 'Switch to 2D View' : 'Enable 3D Scene'}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/70 px-3 py-1.5 font-mono-tech text-[11px] text-slate-200 transition-all hover:border-cyan-400/50 hover:text-cyan-300 cursor-pointer"
          >
            {enable3D ? (
              <>
                <Layers className="h-3.5 w-3.5 text-cyan-400" />
                <span>View 2D</span>
              </>
            ) : (
              <>
                <Box className="h-3.5 w-3.5 text-violet-400" />
                <span>Enable 3D</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-transform hover:scale-[1.03] cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="inline-flex md:hidden items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/70 p-2 text-slate-200"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="glass-panel mx-auto mt-2 max-w-6xl rounded-2xl p-4 md:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-slate-200 hover:bg-white/8"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenResume();
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-4 py-2.5 text-sm font-semibold text-slate-950"
            >
              <Sparkles className="h-4 w-4" />
              <span>Open Resume / CV</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
