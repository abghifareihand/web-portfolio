import React, { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Lock,
  Maximize2
} from 'lucide-react';
import { GithubIcon } from './TechIcons';
import { useLanguage } from '../context/LanguageContext';

export default function CaseStudyPage({ project, onBack, onOpenLightbox }) {
  const { t } = useLanguage();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [project]);

  if (!project) return null;

  const highlights = project.highlights || project.architecturePoints || [];
  const screenshots = project.screenshots || [];
  const coverImg = project.coverImage || (screenshots.length > 0 ? screenshots[0] : '');
  const hasPublicGithub = Boolean(project.github && project.github !== '#');

  return (
    <div className="case-study-page">
      <div className="site-container">
        <div className="case-study-top-nav">
          <button
            type="button"
            className="case-study-back-btn"
            onClick={onBack}
          >
            <ArrowLeft size={15} />
            <span>{t('caseStudy.backBtn')}</span>
          </button>

          <div className="case-study-breadcrumb-trail">
            <span>/ {project.title}</span>
          </div>
        </div>

        <header className="case-study-header">
          <div className="case-study-meta-line">
            <span className="case-study-cat">{project.categoryLabel}</span>
            <span>&bull;</span>
            <span>{project.year}</span>
          </div>

          <h1 className="case-study-title">{project.title}</h1>
          <p className="case-study-summary">{project.summary}</p>

          {coverImg && (
            <button
              type="button"
              className="case-study-cover-frame"
              onClick={() => onOpenLightbox(project, 0)}
              aria-label={t('caseStudy.inspectFullscreen')}
            >
              <img src={coverImg} alt={`${project.title} cover`} />
            </button>
          )}
        </header>

        <div className="case-study-content-grid">
          <div className="case-study-main-col">
            <section className="case-study-section">
              <h2 className="case-study-section-heading">{t('caseStudy.projectOverview')}</h2>
              <div className="case-study-overview-body">
                {Array.isArray(project.overview) ? (
                  project.overview.map((para, idx) => (
                    <p key={idx} className="case-study-overview-paragraph">
                      {para}
                    </p>
                  ))
                ) : project.overview ? (
                  <p className="case-study-overview-paragraph">{project.overview}</p>
                ) : (
                  <>
                    {project.problem && <p className="case-study-overview-paragraph">{project.problem}</p>}
                    {project.solution && <p className="case-study-overview-paragraph">{project.solution}</p>}
                  </>
                )}
              </div>
            </section>

            <section className="case-study-section">
              <h2 className="case-study-section-heading">{t('caseStudy.keyFeatures')}</h2>
              <ul className="case-study-features-list">
                {highlights.map((item, idx) => (
                  <li key={idx} className="case-study-feature-item">
                    <CheckCircle2 size={16} className="feature-check-icon" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="case-study-sidebar-col">
            <div>
              <h3 className="sidebar-block-title">{t('caseStudy.projectInfo')}</h3>
              <div className="sidebar-info-table">
                <div className="info-row">
                  <span className="info-key">{t('caseStudy.category')}</span>
                  <span className="info-val">{project.categoryLabel}</span>
                </div>
                <div className="info-row">
                  <span className="info-key">{t('caseStudy.year')}</span>
                  <span className="info-val">{project.year}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="sidebar-block-title">{t('caseStudy.techStack')}</h3>
              <div className="sidebar-tags-wrap">
                {project.tags.map((tag) => (
                  <span key={tag} className="tech-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="sidebar-block-title">{t('caseStudy.projectLinks')}</h3>
              {hasPublicGithub ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sidebar-link-btn"
                >
                  <span className="link-left">
                    <GithubIcon size={15} />
                    <span>{t('caseStudy.sourceCode')}</span>
                  </span>
                  <ArrowRight size={14} />
                </a>
              ) : (
                <div className="sidebar-private-note">
                  <Lock size={14} />
                  <span>{t('caseStudy.privateCode')}</span>
                </div>
              )}
            </div>
          </aside>
        </div>

        {screenshots.length > 0 && (
          <section className="case-study-screenshots-section">
            <h2 className="case-study-section-heading">{t('caseStudy.screenshotsPreviews')}</h2>
            <div className="screenshots-gallery-grid">
              {screenshots.map((imgUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  className="case-study-screenshot-item"
                  onClick={() => onOpenLightbox(project, idx)}
                  aria-label={`${project.title} Preview ${idx + 1} — ${t('caseStudy.inspectFullscreen')}`}
                >
                  <img src={imgUrl} alt={`${project.title} Preview ${idx + 1}`} loading="lazy" />
                  <span className="screenshot-zoom-indicator" aria-hidden="true">
                    <Maximize2 size={14} />
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}

        <div style={{ marginTop: '40px' }}>
          <button
            type="button"
            className="case-study-back-btn"
            onClick={onBack}
          >
            <ArrowLeft size={15} />
            <span>{t('caseStudy.backBtn')}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
