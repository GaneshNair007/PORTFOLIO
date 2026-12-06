import { useState } from 'react';
import { ArrowUpRight, Box, Layers, Menu, X } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';

interface NavbarProps {
  enable3D: boolean;
  onToggle3D: () => void;
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { label: 'Work', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Archive', href: '#archive' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ enable3D, onToggle3D, onOpenResume }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header no-print">
      <nav className="site-nav" aria-label="Primary navigation">
        <a className="brand-lockup" href="#top" aria-label="Ganesh Nair, home">
          <span className="brand-mark" aria-hidden="true">g.</span>
          <span className="brand-name">Ganesh Nair<span className="brand-dot">.</span></span>
        </a>

        <div className="nav-links">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="scene-toggle"
            onClick={onToggle3D}
            aria-label={enable3D ? 'Turn off the 3D scene' : 'Turn on the 3D scene'}
            title={enable3D ? 'Turn off 3D' : 'Turn on 3D'}
          >
            {enable3D ? <Layers size={15} /> : <Box size={15} />}
            <span>{enable3D ? '3D on' : '3D off'}</span>
          </button>
          <button type="button" className="nav-cta" onClick={onOpenResume}>
            Résumé <ArrowUpRight size={15} />
          </button>
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="mobile-nav">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
          <button type="button" onClick={() => { setMenuOpen(false); onOpenResume(); }}>
            Open résumé
          </button>
          <a href={PROFILE.github} target="_blank" rel="noreferrer">GitHub ↗</a>
        </div>
      )}
    </header>
  );
}
