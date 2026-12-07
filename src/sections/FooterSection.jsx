import { PROFILE } from '../data/portfolioData';

export function FooterSection() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-panel">
          <div className="footer-left">
            <p className="footer-brand">
              {PROFILE.footerBrand}
              <span className="footer-brand__dot">.</span>
            </p>
            <p className="footer-tagline">{PROFILE.closingSummary}</p>
          </div>

          <p className="footer-copyright">&copy; 2026 {PROFILE.name}.</p>
        </div>
      </div>
    </footer>
  );
}
