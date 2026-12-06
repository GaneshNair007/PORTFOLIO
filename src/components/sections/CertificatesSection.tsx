import { useMemo, useState } from 'react';
import { ExternalLink, Maximize2, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS, type CertProvider } from '../../data/certifications';
import ImageLightbox from '../ui/ImageLightbox';

const PROVIDERS: Array<'All' | CertProvider> = [
  'All',
  'IBM',
  'Infosys',
  'Simplilearn',
  'Microsoft',
  'McKinsey',
  'HackerRank',
  'Be10x',
];

export default function CertificatesSection() {
  const [provider, setProvider] = useState<'All' | CertProvider>('All');
  const [preview, setPreview] = useState<{ title: string; subtitle: string; imageUrl: string } | null>(null);

  const filtered = useMemo(() => {
    if (provider === 'All') return CERTIFICATIONS;
    return CERTIFICATIONS.filter((c) => c.provider === provider);
  }, [provider]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: CERTIFICATIONS.length };
    for (const c of CERTIFICATIONS) {
      map[c.provider] = (map[c.provider] || 0) + 1;
    }
    return map;
  }, []);

  return (
    <section id="certificates" className="paper-section relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-6">
          <div>
            <p className="section-kicker">The learning log · selected credentials</p>
            <h2 className="section-heading mt-5">
              {CERTIFICATIONS.length} credentials <em>and counting.</em>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--ink-muted)]">
            Course certificates, skill assessments, and completion programs are categorized separately. Verification links appear only where an authentic URL exists.
          </p>
        </div>

        {/* Provider Filter Bar */}
        <div className="certificate-filters mt-7 flex flex-wrap gap-2 border-y border-[var(--rule)] py-3">
          {PROVIDERS.map((p) => {
            const active = provider === p;
            return (
              <button
                key={p}
                type="button"
                onClick={() => setProvider(p)}
                className={`min-h-[38px] rounded-sm px-3 py-1.5 font-mono-tech text-xs transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-semibold'
                    : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {p} ({counts[p] || 0})
              </button>
            );
          })}
        </div>

        {/* Certificate Cards */}
        <div className="certificate-grid mt-6 grid gap-px sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((cert) => (
            <div
              key={cert.id}
              className="certificate-entry flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono-tech text-[11px]">
                  <span className="font-semibold text-[var(--accent)]">{cert.provider}</span>
                  <span className="text-[var(--ink-muted)]">{cert.kind}</span>
                </div>

                {cert.imageUrl ? (
                  <button
                    type="button"
                    onClick={() =>
                      setPreview({
                        title: cert.title,
                        subtitle: `${cert.provider} · Issued ${cert.issued}${cert.credentialId ? ` · ID ${cert.credentialId}` : ''}`,
                        imageUrl: cert.imageUrl!,
                      })
                    }
                    data-cursor="VIEW"
                    className="certificate-entry__image group relative mt-3 cursor-pointer border-0 p-0"
                  >
                    <img
                      src={cert.imageUrl}
                      alt={`${cert.title} certificate`}
                      loading="lazy"
                      className="h-full w-full object-contain p-1"
                    />
                    <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-sm bg-black/80 px-2 py-1 font-mono-tech text-[10px] text-white">
                      <Maximize2 className="h-3 w-3" />
                      <span>Preview</span>
                    </span>
                  </button>
                ) : (
                  <div className="mt-3 flex aspect-[1.45] w-full flex-col items-center justify-center border border-dashed border-[var(--border)] bg-[var(--bg)] p-4 text-center">
                    <ShieldCheck className="h-5 w-5 text-[var(--accent)]" />
                    <span className="mt-2 font-mono-tech text-xs text-[var(--ink)]">
                      Verified Coursera Record
                    </span>
                    <span className="mt-1 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                      ID: {cert.credentialId}
                    </span>
                  </div>
                )}

                <h3 className="certificate-entry__title mt-3">
                  {cert.title}
                </h3>
                <div className="mt-1 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                  Issued {cert.issued}
                  {cert.credentialId ? ` · ID ${cert.credentialId}` : ''}
                </div>
                {cert.note && (
                  <p className="mt-1.5 text-[11px] text-[var(--ink-muted)]">{cert.note}</p>
                )}
              </div>

              {cert.verifyUrl && (
                <div className="border-t border-[var(--border)] pt-3">
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="OPEN"
                    className="inline-flex min-h-[36px] items-center gap-1.5 font-mono-tech text-xs text-[var(--ink)] hover:text-[var(--accent)]"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-[var(--accent)]" />
                    <span>Verify credential</span>
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <ImageLightbox item={preview} onClose={() => setPreview(null)} />
    </section>
  );
}
