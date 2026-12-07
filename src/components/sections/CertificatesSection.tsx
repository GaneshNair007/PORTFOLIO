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
    <section id="certificates" className="paper-section lando-topo-paper relative z-10 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--paper-border)] pb-6">
          <div>
            <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--paper-muted)]">
              CERTIFICATION GARAGE
            </p>
            <h2 className="mt-2 font-display text-4xl font-extrabold uppercase text-[var(--paper-ink)] sm:text-6xl">
              {CERTIFICATIONS.length} LinkedIn-listed credentials
            </h2>
          </div>
          <p className="max-w-md text-xs text-[var(--paper-muted)] sm:text-sm">
            Course certificates, skill assessments, and completion programs are categorized separately. Verification links appear only where an authentic URL exists.
          </p>
        </div>

        {/* Provider Filter Bar */}
        <div className="mt-6 flex flex-wrap gap-2">
          {PROVIDERS.map((p) => {
            const active = provider === p;
            return (
              <button
                key={p}
                type="button"
                onClick={() => setProvider(p)}
                className={`min-h-[38px] rounded-sm px-3 py-1.5 font-mono-tech text-xs transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#d1ff00] text-[#0e0e10] font-bold border border-[#0e0e10]'
                    : 'border border-[var(--paper-border)] bg-[var(--paper-surface)] text-[var(--paper-muted)] hover:text-[var(--paper-ink)]'
                }`}
              >
                {p} ({counts[p] || 0})
              </button>
            );
          })}
        </div>

        {/* Certificate Cards */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((cert) => (
            <div
              key={cert.id}
              className="paper-card rounded-sm p-4 flex flex-col justify-between gap-4 transition-colors hover:border-[var(--paper-ink)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono-tech text-[11px]">
                  <span className="rounded-sm bg-[#0e0e10] px-2 py-0.5 font-bold text-[#d1ff00]">
                    {cert.provider}
                  </span>
                  <span className="text-[var(--paper-muted)]">{cert.kind}</span>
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
                    className="group relative mt-3 aspect-[16/10] w-full overflow-hidden rounded-sm border border-[var(--paper-border)] bg-white cursor-pointer"
                  >
                    <img
                      src={cert.imageUrl}
                      alt={`${cert.title} certificate`}
                      loading="lazy"
                      className="h-full w-full object-contain p-1 transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-sm bg-[#0e0e10]/85 px-2 py-1 font-mono-tech text-[10px] text-[#d1ff00]">
                      <Maximize2 className="h-3 w-3" />
                      <span>Preview</span>
                    </span>
                  </button>
                ) : (
                  <div className="mt-3 flex aspect-[16/10] w-full flex-col items-center justify-center rounded-sm border border-dashed border-[var(--paper-border)] bg-[var(--paper-bg)] p-4 text-center">
                    <ShieldCheck className="h-5 w-5 text-[var(--paper-ink)]" />
                    <span className="mt-2 font-mono-tech text-xs font-semibold text-[var(--paper-ink)]">
                      Verified Coursera Record
                    </span>
                    <span className="mt-1 font-mono-tech text-[11px] text-[var(--paper-muted)]">
                      ID: {cert.credentialId}
                    </span>
                  </div>
                )}

                <h3 className="mt-3 font-display text-xl font-bold uppercase text-[var(--paper-ink)]">
                  {cert.title}
                </h3>
                <div className="mt-1 font-mono-tech text-[11px] text-[var(--paper-muted)]">
                  Issued {cert.issued}
                  {cert.credentialId ? ` · ID ${cert.credentialId}` : ''}
                </div>
                {cert.note && (
                  <p className="mt-1.5 text-[11px] text-[var(--paper-muted)]">{cert.note}</p>
                )}
              </div>

              {cert.verifyUrl && (
                <div className="border-t border-[var(--paper-border)] pt-3">
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="OPEN"
                    className="inline-flex min-h-[36px] items-center gap-1.5 font-mono-tech text-xs font-semibold text-[var(--paper-ink)] hover:underline"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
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
