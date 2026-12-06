import { useState } from 'react';
import { Command, FileText, Moon, Sun, Box, Layers, X } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';

interface NavbarProps {
  enable3D: boolean;
  onToggle3D: () => void;
  isLightTheme: boolean;
  onToggleTheme: () => void;
  onOpenCommand: () => void;
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Practice', href: '#practice' },
  { label: 'Archive', href: '#archive' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({
  enable3D,
  onToggle3D,
  isLightTheme,
  onToggleTheme,
  onOpenCommand,
  onOpenResume,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="no-print fixed top-0 left-0 right-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8"
      >
        <a
          href="#top"
          className="flex items-center gap-3 text-sm font-semibold tracking-tight text-[var(--ink)]"
        >
          <span className="font-mono-tech text-xs text-[var(--accent)]">GN/007</span>
          <span className="font-display text-base font-bold tracking-tight">{PROFILE.name}</span>
        </a>

        <div className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open command palette"
            className="hidden sm:inline-flex min-h-[36px] items-center gap-2 rounded-sm border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 font-mono-tech text-[11px] text-[var(--ink-muted)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)] cursor-pointer"
          >
            <Command className="h-3.5 w-3.5" />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isLightTheme ? 'Switch to Obsidian dark theme' : 'Switch to Paper light theme'}
            title={isLightTheme ? 'Obsidian dark' : 'Editorial paper'}
            className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-sm border border-[var(--border)] bg-[var(--surface)] px-2.5 text-[var(--ink-muted)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)] cursor-pointer"
          >
            {isLightTheme ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={onToggle3D}
            aria-label={enable3D ? 'Switch to 2D View' : 'Enable 3D Scene'}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-sm border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 font-mono-tech text-[11px] text-[var(--ink)] transition-colors hover:border-[var(--accent)] cursor-pointer"
          >
            {enable3D ? (
              <>
                <Layers className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>2D</span>
              </>
            ) : (
              <>
                <Box className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>3D</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="hidden sm:inline-flex min-h-[36px] items-center gap-1.5 rounded-sm bg-[var(--accent)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-90 cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="inline-flex md:hidden min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-sm border border-[var(--border)] bg-[var(--surface)] px-3 font-mono-tech text-xs text-[var(--ink)]"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <span>Menu</span>}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="border-t border-[var(--border)] bg-[var(--bg)] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center justify-between border-b border-[var(--border)] px-2 text-sm font-medium text-[var(--ink)]"
              >
                <span>{item.label}</span>
                <span className="font-mono-tech text-xs text-[var(--ink-muted)]">Jump</span>
              </a>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenCommand();
                }}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[var(--border)] bg-[var(--surface)] text-xs font-medium text-[var(--ink)]"
              >
                <Command className="h-3.5 w-3.5" />
                <span>Quick jump</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenResume();
                }}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[var(--accent)] text-xs font-semibold text-[var(--accent-ink)]"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Resume</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
