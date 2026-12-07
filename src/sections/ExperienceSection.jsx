import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, FileBadge2 } from 'lucide-react';
import { EXPERIENCE_DATA } from '../data/portfolioData';
import { CertificateModal } from '../components/CertificateModal';

export function ExperienceSection() {
  const [activeCertificate, setActiveCertificate] = useState(null);

  return (
    <section id="experience" className="section-block">
      <div className="container">
        <div className="section-surface">
          <div className="section-top-split">
            <div>
              <span className="section-kicker">Career Path</span>
              <h2 className="section-heading">Experience Timeline</h2>
            </div>
          </div>

          <div className="experience-timeline">
            {EXPERIENCE_DATA.map((item, index) => (
              <motion.article
                key={item.id}
                className="experience-card"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
              >
                <span
                  className={`experience-marker${item.isCurrent ? ' experience-marker--current' : ''}`}
                  aria-hidden="true"
                />

                <span className="experience-duration">
                  <Calendar size={13} aria-hidden="true" />
                  <span>{item.period}</span>
                </span>

                <h3 className="experience-role">{item.role}</h3>
                <p className="experience-company">{item.company}</p>
                <p className="experience-desc">{item.desc}</p>

                {item.certificate && (
                  <button
                    type="button"
                    className="experience-cert-link"
                    onClick={() => setActiveCertificate(item)}
                    aria-label={`View certificate from ${item.company}`}
                  >
                    <FileBadge2 size={15} aria-hidden="true" />
                    <span>View Certificate</span>
                  </button>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      <CertificateModal
        item={activeCertificate}
        onClose={() => setActiveCertificate(null)}
      />
    </section>
  );
}
