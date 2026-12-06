import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, ArrowUpRight, FileText, Box, Sun, Moon } from 'lucide-react';
import { PROFILE, PROJECTS, type ProjectEntry } from '../../data/portfolioData';
import type { SculptureMode } from '../three/Scene3D';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (p: ProjectEntry) => void;
  onOpenResume: () => void;
  enable3D: boolean;
  onToggle3D: () => void;
  isLightTheme: boolean;
  onToggleTheme: () => void;
  sculptureMode: SculptureMode;
  onCycleSculpture: () => void;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  meta: string;
  action: () => void;
}

export default function CommandPalette({
  open,
  onClose,
  onSelectProject,
  onOpenResume,
  enable3D,
  onToggle3D,
  isLightTheme,
  onToggleTheme,
  sculptureMode,
  onCycleSculpture,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setActiveIndex(0);
      return;
    }
    const timer = setTimeout(() => inputRef.current?.focus(), 20);
    return () => clearTimeout(timer);
  }, [open]);

  const items = useMemo<CommandItem[]>(() => {
    const actions: CommandItem[] = [
      {
        id: 'action-resume',
        group: 'Actions',
        label: 'Open printable resume',
        meta: 'CV / PDF',
        action: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'action-theme',
        group: 'Actions',
        label: isLightTheme ? 'Switch to Obsidian dark theme' : 'Switch to Editorial paper theme',
        meta: 'Theme',
        action: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'action-3d',
        group: 'Actions',
        label: enable3D ? 'Switch to 2D layout' : 'Enable 3D WebGL sculpture',
        meta: 'Renderer',
        action: () => {
          onToggle3D();
          onClose();
        },
      },
      {
        id: 'action-sculpture',
        group: 'Actions',
        label: `Cycle 3D sculpture mode (current: ${sculptureMode})`,
        meta: 'WebGL',
        action: () => {
          onCycleSculpture();
          onClose();
        },
      },
      {
        id: 'action-github',
        group: 'Links',
        label: 'Open GitHub profile (GaneshNair007)',
        meta: 'External',
        action: () => {
          window.open(PROFILE.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    const projectItems: CommandItem[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Repositories',
      label: p.title,
      meta: p.liveUrl ? `${p.language} · Live` : p.language,
      action: () => {
        onClose();
        onSelectProject(p);
      },
    }));

    const all = [...actions, ...projectItems];
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [
    query,
    isLightTheme,
    enable3D,
    sculptureMode,
    onClose,
    onOpenResume,
    onToggleTheme,
    onToggle3D,
    onCycleSculpture,
    onSelectProject,
  ]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (items.length ? (prev + 1) % items.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (items.length ? (prev - 1 + items.length) % items.length : 0));
      } else if (e.key === 'Enter' && items[activeIndex]) {
        e.preventDefault();
        items[activeIndex].action();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, items, activeIndex, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      className="fixed inset-0 z-[95] flex items-start justify-center bg-black/65 px-4 pt-[12vh] backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="floating-overlay w-full max-w-xl overflow-hidden rounded-lg shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a project, open resume, or toggle theme..."
            aria-label="Filter commands and repositories"
            className="w-full bg-transparent text-sm text-[var(--ink)] placeholder-[var(--ink-muted)] outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded-sm border border-[var(--border)] p-1 text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {items.length === 0 ? (
            <div className="px-4 py-8 text-center text-xs text-[var(--ink-muted)]">
              No matching command or repository for "{query}".
            </div>
          ) : (
            items.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={item.action}
                  className={`flex w-full items-center justify-between rounded-sm px-3 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                      : 'text-[var(--ink)] hover:bg-[var(--surface-elevated)]'
                  }`}
                >
                  <span className="flex items-center gap-2.5 truncate">
                    {item.id === 'action-resume' && <FileText className="h-3.5 w-3.5 shrink-0" />}
                    {item.id === 'action-theme' &&
                      (isLightTheme ? (
                        <Moon className="h-3.5 w-3.5 shrink-0" />
                      ) : (
                        <Sun className="h-3.5 w-3.5 shrink-0" />
                      ))}
                    {(item.id === 'action-3d' || item.id === 'action-sculpture') && (
                      <Box className="h-3.5 w-3.5 shrink-0" />
                    )}
                    {item.id === 'action-github' && <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />}
                    <span className="truncate font-medium">{item.label}</span>
                  </span>
                  <span
                    className={`ml-3 shrink-0 font-mono-tech text-[11px] ${
                      selected ? 'opacity-90' : 'text-[var(--ink-muted)]'
                    }`}
                  >
                    {item.meta}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] px-4 py-2 font-mono-tech text-[11px] text-[var(--ink-muted)]">
          <span>Arrows to navigate, Enter to run</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
