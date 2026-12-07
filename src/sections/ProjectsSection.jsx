import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { PROJECTS_DATA } from '../data/portfolioData';

export function ProjectsSection() {
  return (
    <section id="projects" className="section-block">
      <div className="container">
        <div className="section-surface">
          <div className="section-top-split">
            <div>
              <span className="section-kicker">Selected Work</span>
              <h2 className="section-heading">Featured Projects</h2>
            </div>
          </div>

          <div className="projects-grid">
            {PROJECTS_DATA.map((project, index) => (
              <motion.article
                key={project.id}
                className="project-card"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
              >
                <div className="project-card__logo-stage">
                  <img
                    src={project.image}
                    alt={`${project.title} logo`}
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="project-card__content">
                  <div className="project-card__header">
                    <h3 className="project-card__title">{project.title}</h3>

                    <div className="project-card__links">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-icon-link"
                          aria-label={`${project.title} GitHub repository`}
                          title="GitHub"
                        >
                          <FaGithub size={15} aria-hidden="true" />
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-icon-link"
                          aria-label={`${project.title} deployed website`}
                          title="Visit Website"
                        >
                          <ExternalLink size={15} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="project-card__desc">{project.desc}</p>

                  <div className="project-tags" aria-label="Technology stack">
                    {project.tech.map((tech) => (
                      <span key={tech} className="project-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
