import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from '../ui/BrandIcons';
import { PROFILE } from '../../data/portfolioData';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export default function HeroSection({ onOpenResume }: HeroSectionProps) {
  return (
    <section id="top" className="hero-section relative">
      <div className="hero-blueprint" aria-hidden="true" />
      <div className="hero-inner">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="eyebrow eyebrow-light">
            <span className="eyebrow-orbit" aria-hidden="true"><i /></span>
            <span>AI &amp; ML student · software builder · Pune, India</span>
          </div>

          <h1 className="hero-title">
            I make useful
            <span className="hero-title-second">things feel</span>
            <span className="hero-title-third">more human<span className="accent-mark">.</span></span>
          </h1>

          <div className="hero-bottom">
            <p className="hero-intro">
              I’m Ganesh. I build thoughtful software for complicated problems, from computer vision in the field to AI tools that keep people in control.
            </p>
            <div className="hero-actions">
              <a className="button button-lime" href="#projects">
                See what I’ve made <ArrowDownRight size={17} />
              </a>
              <button type="button" className="button button-quiet" onClick={onOpenResume}>
                A little more about me <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="hero-stamp"
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.7, rotate: -18 }}
          animate={{ opacity: 1, scale: 1, rotate: 9 }}
          transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <span>Curious</span>
          <span>by nature</span>
          <i>✳</i>
        </motion.div>

        <div className="hero-bottomline">
          <span>Scroll to wander</span>
          <span className="hero-scroll-line" aria-hidden="true" />
          <span>01 / 04</span>
          <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="Visit Ganesh on GitHub">
            GitHub <GithubIcon className="h-3.5 w-3.5" /> <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </section>
  );
}
