import { motion } from 'framer-motion';
import { Code2, Database, Globe, Server, Wrench } from 'lucide-react';
import { SKILLS_DATA } from '../data/portfolioData';

const SKILL_ICONS = {
  languages: Code2,
  frontend: Globe,
  backend: Server,
  database: Database,
  tools: Wrench,
};

export function SkillsSection() {
  return (
    <section id="skills" className="section-block">
      <div className="container">
        <div className="section-surface">
          <div className="section-top-split">
            <div>
              <span className="section-kicker">Technical Arsenal</span>
              <h2 className="section-heading">Expertise &amp; Skills</h2>
            </div>
          </div>

          <div className="skills-row">
            {SKILLS_DATA.map((group, index) => {
              const Icon = SKILL_ICONS[group.id] || Code2;
              return (
                <motion.article
                  key={group.id}
                  className="skill-card"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: index * 0.04 }}
                >
                  <div className="skill-icon-circle" aria-hidden="true">
                    <Icon size={21} strokeWidth={1.9} />
                  </div>

                  <h3 className="skill-card__heading">{group.name}</h3>

                  <ul className="skill-list">
                    {group.items.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
