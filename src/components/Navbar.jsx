import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar({ theme, onToggleTheme, isCaseStudyOpen, onNavigateSection }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { lang, toggleLang, t } = useLanguage();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navItems = [
    { id: 'about', label: t('nav.about') },
    { id: 'projects', label: t('nav.projects') },
    { id: 'experience', label: t('nav.experience') },
    { id: 'certificates', label: t('nav.certificates') },
    { id: 'contact', label: t('nav.contact') }
  ];

  const handleLinkClick = (e, id) => {
    setMobileMenuOpen(false);
    if (isCaseStudyOpen && onNavigateSection) {
      e.preventDefault();
      onNavigateSection(id);
    }
  };

  return (
    <header className="navbar">
      <div className="site-container navbar-container">
        <a
          href="#about"
          className="nav-brand"
          onClick={(e) => handleLinkClick(e, 'about')}
        >
          <span>Abghi Fareihan</span>
          <span className="nav-brand-dot" aria-hidden="true">.</span>
        </a>

        <nav aria-label="Primary navigation">
          <ul className="nav-links">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="nav-link"
                  onClick={(e) => handleLinkClick(e, item.id)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="nav-control-btn lang-toggle-btn"
            onClick={toggleLang}
            title={lang === 'en' ? t('nav.switchToId') : t('nav.switchToEn')}
            aria-label="Toggle language between English and Indonesian"
          >
            <span>{lang.toUpperCase()}</span>
          </button>

          <button
            type="button"
            className="nav-control-btn theme-toggle-btn"
            onClick={onToggleTheme}
            title={theme === 'dark' ? t('nav.switchToLight') : t('nav.switchToDark')}
            aria-label={theme === 'dark' ? t('nav.switchToLight') : t('nav.switchToDark')}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            type="button"
            className="nav-mobile-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-nav-menu">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="nav-link"
              onClick={(e) => handleLinkClick(e, item.id)}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
