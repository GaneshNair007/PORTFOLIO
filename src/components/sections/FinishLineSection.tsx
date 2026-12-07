import { useState } from 'react';
import { Check, Copy, FileText, Mail, ArrowUpRight, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons';
import { PERSONAL } from '../../data/personal';

interface FinishLineSectionProps {
  onOpenResume: () => void;
}

export default function FinishLineSection({ onOpenResume }: FinishLineSectionProps) {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PERSONAL.email}`;
    }
  };

  const handleCompose = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      senderName ? `Portfolio note from ${senderName}` : 'Portfolio inquiry for Ganesh Nair'
    );
    const body = encodeURIComponent(message || '');
    window.location.href = `mailto:${PERSONAL.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative z-10 bg-[var(--bg)] pt-16 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Checkered Finish Line Divider */}
        <div
          className="mb-10 h-3 w-full border border-[var(--border)] opacity-85"
          style={{
            backgroundImage:
              'repeating-conic-gradient(var(--ink) 0% 25%, transparent 0% 50%)',
            backgroundSize: '16px 16px',
          }}
          aria-hidden="true"
        />

        <div className="editorial-surface rounded-sm p-6 sm:p-12">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono-tech text-xs font-semibold text-[var(--accent)]">
                ACT 03 · THE FINISH LINE
              </p>

              <h2 className="mt-3 font-display text-5xl font-extrabold uppercase tracking-tight text-[var(--ink)] sm:text-7xl">
                {PERSONAL.name.toUpperCase()}
              </h2>
              <p className="mt-2 font-mono-tech text-xs text-[var(--ink-muted)] sm:text-sm">
                {PERSONAL.headlineTitle.toUpperCase()} · B.TECH ARTIFICIAL INTELLIGENCE &amp; MACHINE LEARNING
              </p>

              <p className="mt-6 font-display text-2xl font-extrabold uppercase text-[var(--accent)] sm:text-3xl">
                {PERSONAL.closingStatement}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={PERSONAL.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="OPEN"
                  className="inline-flex min-h-[46px] items-center gap-2.5 rounded-sm bg-[#d1ff00] px-5 py-2.5 font-mono-tech text-xs font-bold uppercase text-[#0e0e10] transition-opacity hover:opacity-90"
                >
                  <LinkedinIcon className="h-4 w-4" />
                  <span>LinkedIn: {PERSONAL.linkedinLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href={PERSONAL.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="OPEN"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-sm border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 font-mono-tech text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)]"
                >
                  <GithubIcon className="h-4 w-4" />
                  <span>{PERSONAL.githubHandle}</span>
                </a>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-sm border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 font-mono-tech text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)] cursor-pointer"
                >
                  <FileText className="h-4 w-4 text-[var(--accent)]" />
                  <span>Resume / PDF</span>
                </button>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${PERSONAL.email}`}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 font-mono-tech text-xs text-[var(--ink)]"
                >
                  <Mail className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>{PERSONAL.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono-tech text-xs text-[var(--ink)] hover:border-[var(--accent)] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <form onSubmit={handleCompose} className="lg:col-span-5 space-y-4">
              <div>
                <label htmlFor="finish-name" className="block font-mono-tech text-xs text-[var(--ink-muted)]">
                  Your name
                </label>
                <input
                  id="finish-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Your name or team"
                  className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder-[var(--ink-muted)] outline-none focus:border-[var(--accent)]"
                />
              </div>
              <div>
                <label htmlFor="finish-msg" className="block font-mono-tech text-xs text-[var(--ink-muted)]">
                  Message
                </label>
                <textarea
                  id="finish-msg"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Drop your message here..."
                  className="mt-1.5 w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder-[var(--ink-muted)] outline-none focus:border-[var(--accent)]"
                />
              </div>
              <button
                type="submit"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm bg-[#d1ff00] px-5 py-3 font-mono-tech text-xs font-bold uppercase text-[#0e0e10] hover:opacity-90 cursor-pointer"
              >
                <Send className="h-4 w-4" />
                <span>Open email draft</span>
              </button>
            </form>
          </div>
        </div>

        <footer className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6 pb-8 font-mono-tech text-xs text-[var(--ink-muted)]">
          <span>
            GN07 · {PERSONAL.name} · {PERSONAL.linkedinConnectionsSnapshot}
          </span>
          <span>
            {PERSONAL.institution} · {PERSONAL.location}
          </span>
        </footer>
      </div>
    </section>
  );
}
