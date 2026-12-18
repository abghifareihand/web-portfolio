import React, { useState, useEffect } from 'react';
import { FileText, ArrowUpRight, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './TechIcons';
import { getPersonalData } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';

function TypewriterHeadline({ prefix, name }) {
  const fullText = `${prefix}${name}`;
  const [typedLength, setTypedLength] = useState(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return fullText.length;
    }
    return 0;
  });

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    let length = 0;
    let deleting = false;
    let timeoutId;

    const tick = () => {
      if (!deleting) {
        if (length < fullText.length) {
          length += 1;
          setTypedLength(length);
          timeoutId = setTimeout(tick, length === fullText.length ? 2200 : 65);
        } else {
          deleting = true;
          timeoutId = setTimeout(tick, 35);
        }
      } else if (length > 0) {
        length -= 1;
        setTypedLength(length);
        timeoutId = setTimeout(tick, length === 0 ? 450 : 35);
      } else {
        deleting = false;
        timeoutId = setTimeout(tick, 65);
      }
    };

    timeoutId = setTimeout(tick, 180);

    return () => clearTimeout(timeoutId);
  }, [fullText]);

  const visiblePrefix = fullText.slice(0, Math.min(typedLength, prefix.length));
  const visibleName =
    typedLength > prefix.length
      ? fullText.slice(prefix.length, typedLength)
      : '';

  return (
    <h1 className="hero-title" aria-label={fullText}>
      <span className="hero-typewriter-wrap" aria-hidden="true">
        <span className="hero-typewriter-ghost">{fullText}</span>
        <span className="hero-typewriter-live">
          <span>{visiblePrefix}</span>
          <span className="hero-title-accent">{visibleName}</span>
          <span className="hero-cursor" />
        </span>
      </span>
    </h1>
  );
}

export default function Hero({ onShowToast }) {
  const { lang, t } = useLanguage();
  const personal = getPersonalData(lang);
  const greetingPrefix = t('hero.greetingPrefix');

  return (
    <section id="about" className="section-wrapper hero-section">
      <div className="site-container">
        <div className="hero-meta-line">
          <MapPin size={13} aria-hidden="true" />
          <span>{personal.location}</span>
        </div>

        <TypewriterHeadline
          key={`${lang}-${personal.name}`}
          prefix={greetingPrefix}
          name={personal.name}
        />

        <p className="hero-role-subtitle">{t('hero.roleSubtitle')}</p>

        <p className="hero-bio">{t('hero.bio')}</p>

        <div className="hero-actions">
          <a
            href={personal.resumeUrl || '#'}
            target={personal.resumeUrl && personal.resumeUrl !== '#' ? '_blank' : undefined}
            rel={personal.resumeUrl && personal.resumeUrl !== '#' ? 'noopener noreferrer' : undefined}
            className="btn btn-primary"
            onClick={(e) => {
              if (!personal.resumeUrl || personal.resumeUrl === '#') {
                e.preventDefault();
                if (onShowToast) onShowToast(t('hero.resumeNotLinked'));
              }
            }}
          >
            <FileText size={16} />
            <span>{t('hero.viewResume')}</span>
            <ArrowUpRight size={15} />
          </a>

          <div className="hero-social-links">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              title="GitHub"
            >
              <GithubIcon size={16} />
              <span>GitHub</span>
            </a>

            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              title="LinkedIn"
            >
              <LinkedinIcon size={16} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
