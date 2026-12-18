import React from 'react';
import { ArrowUp } from 'lucide-react';
import { personalData } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="site-container footer-row">
        <p className="footer-copyright">
          &copy; {new Date().getFullYear()} {personalData.name}
        </p>

        <div className="footer-right">
          <nav className="footer-links" aria-label="Footer links">
            <a
              href={personalData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              GitHub
            </a>
            <a
              href={personalData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              LinkedIn
            </a>
            <a href={`mailto:${personalData.email}`} className="footer-link">
              Email
            </a>
          </nav>

          <span className="footer-sep" aria-hidden="true">/</span>

          <button
            type="button"
            onClick={scrollToTop}
            className="footer-back-top"
            title={t('footer.backToTop')}
          >
            <span>{t('footer.backToTop')}</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
