import { useEffect } from 'react';
import { X } from 'lucide-react';

interface ImageLightboxProps {
  item: { title: string; subtitle: string; imageUrl: string } | null;
  onClose: () => void;
}

export default function ImageLightbox({ item, onClose }: ImageLightboxProps) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-[92] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="editorial-surface relative max-h-[92vh] w-full max-w-4xl overflow-hidden rounded-sm p-4 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-4 border-b border-[var(--border)] pb-3">
          <div>
            <h3 className="font-display text-lg font-bold text-[var(--ink)]">{item.title}</h3>
            <p className="mt-0.5 font-mono-tech text-xs text-[var(--ink-muted)]">{item.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="flex min-h-[36px] min-w-[36px] items-center justify-center rounded-sm border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex max-h-[74vh] items-center justify-center overflow-auto bg-[var(--bg)] p-2">
          <img
            src={item.imageUrl}
            alt={item.title}
            className="max-h-[70vh] w-auto object-contain"
          />
        </div>
      </div>
    </div>
  );
}
