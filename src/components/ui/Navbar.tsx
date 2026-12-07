import { useEffect, useState } from 'react';
import { Command, FileText, Moon, Sun, Box, Layers, X, Menu, ArrowUpRight } from 'lucide-react';
import { PERSONAL } from '../../data/personal';

interface NavbarProps {
  enable3D: boolean;
  onToggle3D: () => void;
  isLightTheme: boolean;
  onToggleTheme: () => void;
  onOpenCommand: () => void;
  onOpenResume: () => void;
  scrollPct: number;
  isOffTrack: boolean;
}

const DRAWER_LINKS = [
  { num: '01', label: 'ON TRACK — PROJECTS', tag: 'Turns 01–07', href: '#work' },
  { num: '02', label: 'PIT LANE — GARAGE', tag: 'In Development', href: '#garage' },
  { num: '03', label: 'THE PODIUM — RACE RECORD', tag: 'Hackathons & Wins', href: '#achievements' },
  { num: '04', label: 'CREDENTIALS — GARAGE', tag: '12 Verified Certs', href: '#certificates' },
  { num: '05', label: 'REPO LEDGER — ARCHIVE', tag: '27 Repositories', href: '#archive' },
  { num: '06', label: 'OFF TRACK — BEHIND THE HELMET', tag: 'Story & Identity', href: '#about' },
  { num: '07', label: 'THE FINISH LINE — CONTACT', tag: 'Connect & PDF', href: '#contact' },
];

export default function Navbar({
  enable3D,
  onToggle3D,
  isLightTheme,
  onToggleTheme,
  onOpenCommand,
  onOpenResume,
  scrollPct,
  isOffTrack,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <>
      <header className="no-print fixed top-0 left-0 right-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]/88 backdrop-blur-md">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-8"
        >
          {/* Left: Lando-style GN07 Monogram */}
          <a
            href="#top"
            className="flex items-center gap-3 text-sm font-semibold tracking-tight text-[var(--ink)]"
          >
            <span className="inline-flex h-8 items-center justify-center rounded-sm bg-[#d1ff00] px-2 font-display text-base font-extrabold tracking-tight text-[#0e0e10]">
              GN⁰⁷
            </span>
            <span className="hidden sm:inline font-display text-lg font-bold tracking-wide uppercase">
              {PERSONAL.name}
            </span>
          </a>

          {/* Center: Signature ON TRACK / OFF TRACK Switcher */}
          <div
            role="group"
            aria-label="Track mode navigation"
            className="hidden md:flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)] p-1"
          >
            <a
              href="#work"
              data-cursor="TRACK"
              className={`rounded-full px-3.5 py-1 font-mono-tech text-[11px] font-semibold tracking-wider transition-colors ${
                !isOffTrack
                  ? 'bg-[#d1ff00] text-[#0e0e10]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              ON TRACK
            </a>
            <a
              href="#about"
              data-cursor="LENS"
              className={`rounded-full px-3.5 py-1 font-mono-tech text-[11px] font-semibold tracking-wider transition-colors ${
                isOffTrack
                  ? 'bg-[#d1ff00] text-[#0e0e10]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              OFF TRACK
            </a>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenCommand}
              aria-label="Open command palette"
              className="hidden sm:inline-flex min-h-[36px] items-center gap-1.5 rounded-sm border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 font-mono-tech text-[11px] text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)] cursor-pointer"
            >
              <Command className="h-3.5 w-3.5" />
              <span>K</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isLightTheme ? 'Switch to dark motorsport mode' : 'Switch to high-contrast paper mode'}
              className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-sm border border-[var(--border)] bg-[var(--surface)] px-2 text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)] cursor-pointer"
            >
              {isLightTheme ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
            </button>

            <button
              type="button"
              onClick={onToggle3D}
              aria-label={enable3D ? 'Switch to 2D View' : 'Enable 3D F1 Track'}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-sm border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 font-mono-tech text-[11px] text-[var(--ink)] transition-colors hover:border-[var(--accent)] cursor-pointer"
            >
              {enable3D ? (
                <>
                  <Layers className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>2D View</span>
                </>
              ) : (
                <>
                  <Box className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>3D Track</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="hidden sm:inline-flex min-h-[36px] items-center gap-1.5 rounded-sm bg-[#d1ff00] px-3.5 py-1.5 font-mono-tech text-xs font-bold text-[#0e0e10] transition-opacity hover:opacity-90 cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>RESUME</span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-sm border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono-tech text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)] cursor-pointer"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4 text-[var(--accent)]" />}
              <span className="hidden sm:inline">{menuOpen ? 'CLOSE' : 'MENU'}</span>
            </button>
          </div>
        </nav>

        {/* Electric Volt-Lime Lap Progress Hairline */}
        <div className="h-[2px] w-full bg-[var(--border)]/50" aria-hidden="true">
          <div
            className="h-full bg-[#d1ff00] transition-[width] duration-75"
            style={{ width: `${Math.round(scrollPct * 100)}%` }}
          />
        </div>
      </header>

      {/* Lando-style Full-Screen Split Navigation Curtain Overlay */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full navigation drawer"
          className="no-print fixed inset-0 z-[75] overflow-y-auto bg-[#0e0e10] text-[#f4f2ed] pt-24 pb-12"
        >
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-8 divide-y divide-[#272730] border-y border-[#272730]">
              {DRAWER_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  data-cursor="GO"
                  className="group flex items-center justify-between py-4 sm:py-5 transition-colors hover:bg-[#17171c] px-2"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono-tech text-xs text-[#d1ff00]">{item.num}</span>
                    <span className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#f4f2ed] transition-transform duration-200 group-hover:translate-x-2 group-hover:text-[#d1ff00] sm:text-4xl">
                      {item.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 font-mono-tech text-xs text-[#9b9890]">
                    <span className="hidden sm:inline">{item.tag}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#d1ff00]" />
                  </div>
                </a>
              ))}
            </div>

            <div className="lg:col-span-4 flex flex-col justify-between gap-8 rounded-sm border border-[#272730] bg-[#151519] p-6">
              <div>
                <div className="font-mono-tech text-xs text-[#d1ff00]">DRIVER TELEMETRY</div>
                <div className="mt-2 font-display text-3xl font-extrabold uppercase text-white">
                  {PERSONAL.name}
                </div>
                <p className="mt-1 font-mono-tech text-xs text-[#9b9890]">
                  {PERSONAL.headlineTitle} · {PERSONAL.institution}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#9b9890]">
                  {PERSONAL.tagline}
                </p>
              </div>

              <div className="space-y-3 border-t border-[#272730] pt-5">
                <div className="font-mono-tech text-xs text-[#9b9890]">
                  {PERSONAL.location} · {PERSONAL.coordinates}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenResume();
                    }}
                    className="flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#d1ff00] font-mono-tech text-xs font-bold text-[#0e0e10] cursor-pointer"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span>RESUME / PDF</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenCommand();
                    }}
                    className="flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#272730] bg-[#0e0e10] font-mono-tech text-xs text-white cursor-pointer"
                  >
                    <Command className="h-3.5 w-3.5 text-[#d1ff00]" />
                    <span>QUICK JUMP</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
