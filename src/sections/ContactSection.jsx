import { motion } from 'framer-motion';
import { Mail, MapPin, Phone } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { CONTACT_CARDS, PROFILE } from '../data/portfolioData';

const CONTACT_ICON_MAP = {
  email: Mail,
  location: MapPin,
  phone: Phone,
};

export function ContactSection() {
  return (
    <section id="contact" className="section-block">
      <div className="container">
        <div className="section-surface">
          <div className="contact-intro">
            <h2 className="section-heading">Let&rsquo;s Connect</h2>
            <p className="contact-description">
              Open to developer roles, freelance work, and meaningful collaborations. Feel free to
              reach out through email or social platforms.
            </p>
          </div>

          <div className="contact-cards-row">
            {CONTACT_CARDS.map((card, index) => {
              const Icon = CONTACT_ICON_MAP[card.id] || Mail;
              return (
                <motion.a
                  key={card.id}
                  href={card.href}
                  target={card.external ? '_blank' : undefined}
                  rel={card.external ? 'noopener noreferrer' : undefined}
                  className="contact-card"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                >
                  <div className="contact-card__icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.9} />
                  </div>
                  <span className="contact-card__label">{card.label}</span>
                  <span className="contact-card__value">{card.value}</span>
                </motion.a>
              );
            })}
          </div>

          <div className="contact-socials" aria-label="Social profiles">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social-icon"
              aria-label="GitHub profile"
              title="GitHub"
            >
              <FaGithub size={19} aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social-icon"
              aria-label="LinkedIn profile"
              title="LinkedIn"
            >
              <FaLinkedinIn size={19} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
