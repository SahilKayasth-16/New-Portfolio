import { motion } from 'framer-motion';
import { ABOUT_DATA } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section id="about" className="section-block">
      <div className="container">
        <div className="section-surface">
          <div className="about-header">
            <h2 className="section-heading">{ABOUT_DATA.heading}</h2>
            <p className="section-subheading">{ABOUT_DATA.subheading}</p>
          </div>

          <p className="about-description">{ABOUT_DATA.description}</p>

          <div className="about-boxes-row">
            {ABOUT_DATA.boxes.map((box, index) => (
              <motion.article
                key={box.id}
                className="about-box"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
              >
                <h3 className="about-box__title">{box.title}</h3>
                <div className="about-box__details">
                  {box.lines.map((line) => (
                    <p key={line} className="about-box__sub">
                      {line}
                    </p>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
