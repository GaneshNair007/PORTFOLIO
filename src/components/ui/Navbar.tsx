import { useState } from 'react';
import { Command, FileText, X, ArrowUpRight } from 'lucide-react';
import { PERSONAL } from '../../data/personal';

interface NavbarProps {
  onOpenCommand: () => void;
  onOpenResume: () => void;
  scrollPct: number;
}

const NAV_LINKS = [
  { label: 'Projects', href: '#work' },
  { label: 'Race record', href: '#achievements' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Off track', href: '#about' },
];

export default function Navbar({
  onOpenCommand,
  onOpenResume,
  scrollPct,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-nav no-print fixed top-0 left-0 right-0 z-50">
      <nav aria-label="Primary navigation" className="mx-auto flex h-[72px] max-w-[1500px] items-center justify-between px-5 sm:px-8">
        <a href="#top" onClick={closeMenu} className="site-nav__brand" aria-label={`${PERSONAL.name} home`}>
          <span className="site-nav__mark">GN</span>
          <span className="site-nav__name">{PERSONAL.name}</span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href} className="site-nav__link">{item.label}</a>
          ))}
          <button type="button" onClick={onOpenCommand} aria-label="Open quick navigation" className="site-nav__icon-button" title="Quick navigation (Ctrl+K)">
            <Command className="h-4 w-4" />
          </button>
          <button type="button" onClick={onOpenResume} className="site-nav__resume">
            Résumé <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button type="button" onClick={onOpenResume} aria-label="Open résumé" className="site-nav__icon-button sm:hidden">
            <FileText className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((previous) => !previous)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="site-nav__menu-button"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <span>Menu</span>}
          </button>
        </div>
      </nav>

      <div className="site-nav__progress" aria-hidden="true"><span style={{ width: `${Math.round(scrollPct * 100)}%` }} /></div>

      {menuOpen && (
        <div id="mobile-menu" className="site-nav__mobile-menu lg:hidden">
          <p className="section-kicker">Navigate · Ganesh Nair</p>
          <div className="site-nav__mobile-links">
            <a href="#top" onClick={closeMenu}><span>00</span>Home</a>
            {NAV_LINKS.map((item, index) => (
              <a key={item.href} href={item.href} onClick={closeMenu}><span>{String(index + 1).padStart(2, '0')}</span>{item.label}</a>
            ))}
            <a href="#contact" onClick={closeMenu}><span>05</span>Contact</a>
          </div>
          <div className="site-nav__mobile-actions">
            <button type="button" onClick={() => { closeMenu(); onOpenCommand(); }}>Quick navigation · Ctrl K</button>
            <button type="button" onClick={() => { closeMenu(); onOpenResume(); }}>Résumé ↗</button>
          </div>
          <div className="site-nav__social">
            <a href={PERSONAL.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href={PERSONAL.githubUrl} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href={`mailto:${PERSONAL.email}`}>Email ↗</a>
          </div>
        </div>
      )}
    </header>
  );
}
