import React, { useEffect } from 'react';
import { X, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './TechIcons';
import { useLanguage } from '../context/LanguageContext';

export default function SpecsPreviewModal({ project, onClose, onOpenCaseStudy }) {
  const { t } = useLanguage();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [onClose]);

  if (!project) return null;

  const highlights = project.highlights || project.architecturePoints || [];
  const hasPublicGithub = Boolean(project.github && project.github !== '#');

  return (
    <div
      className="specs-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="specs-modal-title"
    >
      <div className="specs-modal-content" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="specs-modal-close-btn"
          onClick={onClose}
          aria-label="Close dialog"
        >
          <X size={17} />
        </button>

        <div className="specs-modal-header">
          <div className="specs-meta-line">
            <span className="specs-meta-cat">{project.categoryLabel}</span>
            <span>&bull;</span>
            <span>{project.year}</span>
          </div>
          <h2 id="specs-modal-title" className="specs-modal-title">
            {project.title}
          </h2>
        </div>

        <div className="specs-section">
          <h3 className="specs-section-label">{t('specsModal.summaryOverview')}</h3>
          <p className="specs-summary-text">{project.summary}</p>
        </div>

        <div className="specs-section">
          <h3 className="specs-section-label">{t('specsModal.archHighlights')}</h3>
          <ul className="specs-highlights-list">
            {highlights.map((item, idx) => (
              <li key={idx} className="specs-highlight-item">
                <CheckCircle2 size={15} className="specs-check-icon" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="specs-section">
          <h3 className="specs-section-label">{t('specsModal.techStackTags')}</h3>
          <div className="specs-tags-row">
            {project.tags.map((tag) => (
              <span key={tag} className="tech-tag">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="specs-modal-footer">
          {hasPublicGithub && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <GithubIcon size={15} />
              <span>{t('specsModal.btnGithub')}</span>
            </a>
          )}

          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onOpenCaseStudy(project)}
          >
            <span>{t('specsModal.btnFullCaseStudy')}</span>
            <ArrowUpRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
