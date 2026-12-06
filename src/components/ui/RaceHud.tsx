import type { ProjectEntry } from '../../data/projects';

interface RaceHudProps {
  progress: number;
  currentCheckpoint: ProjectEntry | null;
  nextCheckpoint: ProjectEntry | null;
  isCalm: boolean;
  onToggleCalm: () => void;
}

export default function RaceHud({
  progress,
  currentCheckpoint,
  nextCheckpoint,
  isCalm,
  onToggleCalm,
}: RaceHudProps) {
  const lapPercent = Math.round(progress * 100);
  const currentLabel = currentCheckpoint
    ? `${currentCheckpoint.turnLabel} · ${currentCheckpoint.title}`
    : 'STARTING GRID';
  const nextLabel = nextCheckpoint
    ? `${nextCheckpoint.turnLabel} · ${nextCheckpoint.title}`
    : 'FINISH LINE';

  return (
    <div
      aria-label="Race progress"
      className="no-print fixed right-5 bottom-5 z-40 hidden w-[min(360px,calc(100vw-2.5rem))] rounded-sm border border-[var(--border)] bg-[var(--surface)]/95 md:block"
    >
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-3 py-2">
        <span className="font-mono-tech text-[11px] text-[var(--ink)]">LAP {lapPercent}%</span>
        <button
          type="button"
          onClick={onToggleCalm}
          className="cursor-pointer font-mono-tech text-[11px] text-[var(--ink-muted)] hover:text-[var(--ink)]"
        >
          {isCalm ? 'Resume' : 'Calm'}
        </button>
      </div>
      <div className="space-y-1 px-3 py-2">
        <p className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
          CURRENT · <span className="text-[var(--ink)]">{currentLabel}</span>
        </p>
        <p className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
          NEXT · <span className="text-[var(--ink)]">{nextLabel}</span>
        </p>
        <div
          role="progressbar"
          aria-label="Lap progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={lapPercent}
          className="mt-2 h-1 w-full bg-[var(--border)]"
        >
          <div
            className="h-full bg-[var(--accent)] transition-[width] duration-200"
            style={{ width: `${lapPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
}
