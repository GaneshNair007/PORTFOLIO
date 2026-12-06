import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE, TECH_STACK } from '../../data/portfolioData';

const NOTES = [
  {
    number: '01',
    title: 'Start with the real problem.',
    copy: 'I like projects that connect software to something tangible: a crop, a city, a person making a decision.',
  },
  {
    number: '02',
    title: 'Make the hard part clear.',
    copy: 'A useful interface should make complex systems easier to understand, not ask people to admire the complexity.',
  },
  {
    number: '03',
    title: 'Leave people in control.',
    copy: 'The best tools help people act with more context. They should explain what they know and where they stop.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="about-section section-paper">
      <div className="section-wrap">
        <div className="section-kicker">
          <span>01</span>
          <span>Somewhere between logic and imagination</span>
        </div>

        <div className="about-heading-grid">
          <h2 className="display-heading about-heading">
            Curious by<br /><em>design.</em>
          </h2>
          <div className="about-bio">
            <p className="about-lead">
              I’m an AI &amp; ML student at {PROFILE.education.split('·').pop()?.trim()}, building software with a soft spot for the details.
            </p>
            <p className="body-copy">
              My work moves between machine learning, full-stack products, and visual storytelling. I care about the moment a complicated idea becomes something you can use.
            </p>
            <a className="text-link" href={PROFILE.linkedin} target="_blank" rel="noreferrer">
              A little more on LinkedIn <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="notes-grid">
          {NOTES.map((note, index) => (
            <motion.article
              className="note-card"
              key={note.number}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
            >
              <span className="note-number">{note.number}</span>
              <h3>{note.title}</h3>
              <p>{note.copy}</p>
            </motion.article>
          ))}
        </div>

        <div className="toolkit">
          <div className="toolkit-intro">
            <span className="tiny-label">Things I work with</span>
            <p>Tools change. The curiosity stays.</p>
          </div>
          <div className="toolkit-groups">
            {TECH_STACK.map((group) => (
              <div className="toolkit-row" key={group.group}>
                <span>{group.group}</span>
                <div>
                  {group.items.map((item) => <span className="tool-chip" key={item}>{item}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
