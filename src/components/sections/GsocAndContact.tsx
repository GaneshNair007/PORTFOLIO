import { useState } from 'react';
import { Check, Copy, GitBranch, Mail, MapPin, Send, Terminal } from 'lucide-react';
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
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleComposeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      senderName ? `Portfolio Inquiry from ${senderName}` : 'Portfolio Inquiry'
    );
    const body = encodeURIComponent(message || 'Hi Ganesh, I checked out your 3D portfolio and would love to connect.');
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      {/* GSoC 2027 & Open Source Track */}
      <section id="gsoc" className="relative z-10 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="glass-panel rounded-3xl p-6 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="font-mono-tech text-xs uppercase tracking-widest text-amber-300">
                  04 // Open Source &amp; GSoC 2027 Track
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                  Target Organizations &amp; Rigor
                </h2>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3.5 py-1.5 font-mono-tech text-xs text-amber-200">
                <GitBranch className="h-3.5 w-3.5" />
                Semantic Git · Pytest · Strict Typing
              </span>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {GSOC_TARGETS.map((target) => (
                <div
                  key={target.org}
                  className="rounded-2xl border border-slate-800 bg-slate-950/65 p-5"
                >
                  <div className="flex items-center gap-2 text-sm font-bold text-white">
                    <Terminal className="h-4 w-4 text-cyan-400" />
                    <span>{target.org}</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">{target.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative z-10 pt-10 pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="glass-panel rounded-3xl p-6 sm:p-10">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="font-mono-tech text-xs uppercase tracking-widest text-cyan-400">
                  05 // Connect
                </span>
                <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">
                  Let’s build something verifiable.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  Open to AI Systems Engineering internships, open-source collaborations, hackathons, and research engineering roles.
                </p>

                <div className="mt-6 space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex items-center gap-2 rounded-2xl border border-cyan-400/35 bg-cyan-500/10 px-4 py-2.5 font-mono-tech text-xs text-cyan-200 hover:bg-cyan-500/20"
                    >
                      <Mail className="h-4 w-4" />
                      <span>{PROFILE.email}</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 rounded-2xl border border-slate-700 bg-slate-900/80 px-3.5 py-2.5 font-mono-tech text-xs text-slate-200 hover:border-cyan-400/50 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          <span className="text-emerald-300">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-4 py-2 text-xs font-medium text-white hover:border-cyan-400/50"
                    >
                      <GithubIcon className="h-4 w-4" />
                      <span>GitHub</span>
                    </a>
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-4 py-2 text-xs font-medium text-white hover:border-cyan-400/50"
                    >
                      <LinkedinIcon className="h-4 w-4 text-sky-400" />
                      <span>LinkedIn</span>
                    </a>
                    <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-slate-400">
                      <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                      {PROFILE.location}
                    </span>
                  </div>
                </div>
              </div>

              <form onSubmit={handleComposeSubmit} className="lg:col-span-6 space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block font-mono-tech text-xs text-slate-400">
                    Your Name / Team
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Engineering Lead @ Acme AI"
                    className="mt-1.5 w-full rounded-2xl border border-slate-700/80 bg-slate-950/75 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-400"
                  />
                </div>
                <div>
                  <label htmlFor="contact-msg" className="block font-mono-tech text-xs text-slate-400">
                    Message
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the system, role, or open-source project..."
                    className="mt-1.5 w-full rounded-2xl border border-slate-700/80 bg-slate-950/75 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-400"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3.5 text-sm font-bold text-slate-950 transition-transform hover:scale-[1.01] cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>Open Email Draft</span>
                </button>
              </form>
            </div>
          </div>

          <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-6 font-mono-tech text-xs text-slate-500">
            <span>© 2026 {PROFILE.name} ({PROFILE.handle}) · Built with React, R3F, GLSL &amp; GSAP</span>
            <span>“Continuous learning and honest engineering, one commit at a time.”</span>
          </footer>
        </div>
      </section>
    </>
  );
}
