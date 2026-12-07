import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Calendar, ExternalLink, X } from 'lucide-react';

export function CertificateModal({ item, onClose }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const imageError = Boolean(item?.certificate && failedSrc === item.certificate);

  useEffect(() => {
    if (!item) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="modal-backdrop"
          role="presentation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            className="modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
          >
            <div className="cert-modal-media">
              {imageError ? (
                <div style={{ padding: '48px 24px', textAlign: 'center', color: 'var(--ink-muted)' }}>
                  <Award size={36} style={{ margin: '0 auto 12px', color: 'var(--accent-primary)' }} />
                  <p>Certificate preview could not be loaded inline.</p>
                </div>
              ) : (
                <img
                  src={item.certificate}
                  alt={`${item.company} certificate`}
                  onError={() => setFailedSrc(item.certificate)}
                />
              )}

              <button
                type="button"
                className="modal-close"
                aria-label="Close certificate preview"
                onClick={onClose}
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-content">
              <div className="cert-meta-row">
                <span className="cert-date">
                  <Calendar size={14} aria-hidden="true" />
                  <span>{item.period}</span>
                </span>
              </div>

              <h3 id="cert-modal-title" className="experience-role">
                {item.role}
              </h3>
              <p className="cert-issuer">{item.company}</p>
              <p className="experience-desc">{item.desc}</p>

              <div className="modal-actions-row">
                <a
                  href={item.certificate}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="modal-full-link"
                >
                  <ExternalLink size={15} aria-hidden="true" />
                  <span>Open full-size image</span>
                </a>
                <button type="button" className="modal-done-btn" onClick={onClose}>
                  Done
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
