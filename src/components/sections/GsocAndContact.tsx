import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons';
import { PROFILE } from '../../data/portfolioData';

export default function GsocAndContact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = 'mailto:' + PROFILE.email;
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-inner">
        <div className="section-kicker">
          <span>04</span>
          <span>Leave the door open</span>
        </div>

        <div className="contact-grid">
          <div>
            <span className="tiny-label">Have a good one?</span>
            <h2 className="contact-heading">Let’s make<br /><em>something matter.</em></h2>
          </div>
          <div className="contact-side">
            <p>
              A thoughtful project, an interesting question, a chance to learn something new. I’d love to hear about it.
            </p>
            <a className="email-link" href={'mailto:' + PROFILE.email}>
              <Mail size={18} /> {PROFILE.email} <ArrowUpRight size={18} />
            </a>
            <button type="button" className="copy-email" onClick={copyEmail}>
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? 'Copied to clipboard' : 'Copy email address'}
            </button>
          </div>
        </div>

        <footer className="site-footer">
          <span>© {new Date().getFullYear()} {PROFILE.name}</span>
          <span>Made with curiosity in {PROFILE.location}</span>
          <div>
            <a href={PROFILE.github} target="_blank" rel="noreferrer"><GithubIcon className="h-4 w-4" /> GitHub</a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer"><LinkedinIcon className="h-4 w-4" /> LinkedIn</a>
            <a href="#top" className="back-to-top">Back to top ↑</a>
          </div>
        </footer>
      </div>
    </section>
  );
}
