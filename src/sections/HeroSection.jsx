import { motion } from 'framer-motion';
import { ArrowDownToLine } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function HeroSection() {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-card">
          <div className="hero-grid">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="hero-role">{PROFILE.role}</p>

              <h1 className="hero-headline">
                {PROFILE.headline[0]}
                <br />
                <span className="hero-headline__mid">{PROFILE.headline[1]}</span>
                <br />
                {PROFILE.headline[2]}
              </h1>

              <p className="hero-description">{PROFILE.heroIntro}</p>

              <div className="hero-cta-wrap">
                <a
                  href={PROFILE.resumePath}
                  download={PROFILE.resumeFileName}
                  className="resume-btn hero-resume-btn"
                >
                  <ArrowDownToLine size={17} aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </div>
            </motion.div>

            <motion.div
              className="hero-image-col"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="hero-image-frame">
                <img src={PROFILE.portrait} alt={PROFILE.name} />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
