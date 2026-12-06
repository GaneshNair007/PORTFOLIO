import { useState } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons';
import { GSOC_TARGETS, PROFILE } from '../../data/portfolioData';

export default function GsocAndContact() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleComposeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      senderName ? `Portfolio note from ${senderName}` : 'Portfolio note'
    );
    const body = encodeURIComponent(message || '');
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <section className="relative z-10 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="border-t border-[var(--border)] pt-12">
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono-tech text-xs text-[var(--accent)]">Open source track</p>
                <h2 className="mt-2 font-display text-2xl font-bold text-[var(--ink)] sm:text-3xl">
                  Preparing for Google Summer of Code 2027
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                  Focusing on semantic commits, pytest coverage, and strict Python type hints across four target communities.
                </p>
              </div>

              <div className="lg:col-span-8 grid gap-4 sm:grid-cols-2">
                {GSOC_TARGETS.map((target) => (
                  <div
                    key={target.org}
                    className="editorial-surface rounded-sm p-5"
                  >
                    <h3 className="text-sm font-bold text-[var(--ink)]">{target.org}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                      {target.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="relative z-10 pt-10 pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="editorial-surface rounded-sm p-6 sm:p-10">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="font-mono-tech text-xs text-[var(--accent)]">Contact</p>
                <h2 className="mt-2 font-display text-3xl font-bold text-[var(--ink)] sm:text-5xl">
                  Get in touch.
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                  Available for AI systems internships, open-source engineering, and hackathon teams from Pune or remote.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-2.5">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[var(--border)] bg-[var(--bg)] px-4 py-2 font-mono-tech text-xs text-[var(--ink)] hover:border-[var(--accent)]"
                  >
                    <Mail className="h-4 w-4 text-[var(--accent)]" />
                    <span>{PROFILE.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 font-mono-tech text-xs text-[var(--ink)] hover:border-[var(--ink)] cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy email</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-xs font-medium text-[var(--ink)] hover:border-[var(--ink)]"
                  >
                    <GithubIcon className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-xs font-medium text-[var(--ink)] hover:border-[var(--ink)]"
                  >
                    <LinkedinIcon className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>

              <form onSubmit={handleComposeSubmit} className="lg:col-span-6 space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block font-mono-tech text-xs text-[var(--ink-muted)]">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Your name or organization"
                    className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder-[var(--ink-muted)] outline-none focus:border-[var(--accent)]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-msg" className="block font-mono-tech text-xs text-[var(--ink-muted)]">
                    Message
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Drop your message here..."
                    className="mt-1.5 w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder-[var(--ink-muted)] outline-none focus:border-[var(--accent)]"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-90 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>Open email draft</span>
                </button>
              </form>
            </div>
          </div>

          <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6 pb-8 font-mono-tech text-xs text-[var(--ink-muted)]">
            <span>{PROFILE.name} ({PROFILE.handle})</span>
            <span>{PROFILE.location} · {PROFILE.coordinates}</span>
          </footer>
        </div>
      </section>
    </>
  );
}
