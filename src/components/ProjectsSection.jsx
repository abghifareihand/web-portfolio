import React, { useState, useMemo } from 'react';
import {
  Search,
  FilterX,
  Eye,
  ArrowUpRight,
  ArrowUpDown
} from 'lucide-react';
import { getProjectCategories, getProjectsData } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import ToolsMarquee from './ToolsMarquee';

export default function ProjectsSection({ onOpenSpecs, onOpenCaseStudy }) {
  const { lang, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('newest');

  const projectCategories = useMemo(() => getProjectCategories(lang), [lang]);
  const projectsData = useMemo(() => getProjectsData(lang), [lang]);

  const filteredProjects = useMemo(() => {
    const list = projectsData.filter((project) => {
      const matchCategory =
        activeCategory === 'all' || project.category === activeCategory;

      const query = searchQuery.toLowerCase().trim();
      if (!query) return matchCategory;

      const matchName = project.title.toLowerCase().includes(query);
      const matchSummary = project.summary.toLowerCase().includes(query);
      const matchTags = project.tags.some((tag) => tag.toLowerCase().includes(query));

      return matchCategory && (matchName || matchSummary || matchTags);
    });

    return list.slice().sort((a, b) => {
      const dateA = a.date || a.year || '';
      const dateB = b.date || b.year || '';

      if (sortOrder === 'newest') {
        const cmp = dateB.localeCompare(dateA);
        if (cmp !== 0) return cmp;
        return a.title.localeCompare(b.title);
      }
      const cmp = dateA.localeCompare(dateB);
      if (cmp !== 0) return cmp;
      return a.title.localeCompare(b.title);
    });
  }, [projectsData, activeCategory, searchQuery, sortOrder]);

  const handleResetFilters = () => {
    setActiveCategory('all');
    setSearchQuery('');
    setSortOrder('newest');
  };

  return (
    <section id="projects" className="section-wrapper">
      <div className="site-container">
        <div className="section-header">
          <h2 className="section-title">{t('projects.title')}</h2>
        </div>

        <div className="projects-controls">
          <div className="category-tabs">
            {projectCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`tab-btn ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="search-bar-wrapper">
            <div className="search-and-sort-group">
              <div className="search-box">
                <Search size={15} className="search-icon" />
                <input
                  type="text"
                  className="search-input"
                  placeholder={t('projects.searchPlaceholder')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label={t('projects.searchPlaceholder')}
                />
              </div>

              <button
                type="button"
                className={`sort-toggle-btn ${sortOrder === 'oldest' ? 'sort-oldest-active' : ''}`}
                onClick={() => setSortOrder((prev) => (prev === 'newest' ? 'oldest' : 'newest'))}
                title={sortOrder === 'newest' ? t('projects.sortOldest') : t('projects.sortNewest')}
                aria-label="Toggle sort order by date"
              >
                <ArrowUpDown size={14} className="sort-icon" />
                <span className="sort-label-prefix">{t('projects.sortBy')}</span>
                <span className="sort-label-val">
                  {sortOrder === 'newest' ? t('projects.sortNewest') : t('projects.sortOldest')}
                </span>
              </button>
            </div>

            <div className="results-count">
              {t('projects.showing')} <strong>{filteredProjects.length}</strong> {t('projects.of')} {projectsData.length} {t('projects.projectsText')}
            </div>
          </div>
        </div>

        {filteredProjects.length === 0 && (
          <div className="projects-empty-state">
            <FilterX size={32} color="var(--text-muted)" style={{ marginBottom: '10px' }} />
            <h3 style={{ fontSize: '1.1rem', marginBottom: '6px' }}>{t('projects.noResultsTitle')}</h3>
            <p style={{ marginBottom: '16px', fontSize: '0.92rem' }}>
              {t('projects.noResultsMatching')} &ldquo;{searchQuery}&rdquo;.
            </p>
            <button type="button" onClick={handleResetFilters} className="btn btn-secondary btn-sm">
              {t('projects.resetFilters')}
            </button>
          </div>
        )}

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article key={project.id} className="project-card">
              <button
                type="button"
                className="card-cover-btn"
                onClick={() => onOpenCaseStudy(project)}
                aria-label={`${project.title} — ${t('projects.btnCaseStudy')}`}
              >
                <img
                  src={project.coverImage || `/projects/${project.id}/screen1.png`}
                  alt={`${project.title} Preview`}
                  className="card-cover-img"
                  loading="lazy"
                />
              </button>

              <div className="card-body">
                <div className="card-meta-row">
                  <span className="card-category-label">{project.categoryLabel}</span>
                  <span className="card-year-label">{project.year}</span>
                </div>

                <button
                  type="button"
                  className="card-title-btn"
                  onClick={() => onOpenCaseStudy(project)}
                >
                  <h3 className="card-title">{project.title}</h3>
                </button>

                <p className="card-summary">{project.summary}</p>

                <div className="card-tags">
                  {project.tags.slice(0, 4).map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      className="tech-tag"
                      onClick={() => setSearchQuery(tag)}
                      title={`Filter by ${tag}`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <div className="card-footer-actions">
                <button
                  type="button"
                  className="card-action-btn specs-preview-btn"
                  onClick={() => onOpenSpecs(project)}
                >
                  <Eye size={15} />
                  <span>{t('projects.btnPreview')}</span>
                </button>

                <button
                  type="button"
                  className="card-action-btn case-study-action-btn"
                  onClick={() => onOpenCaseStudy(project)}
                >
                  <span>{t('projects.btnCaseStudy')}</span>
                  <ArrowUpRight size={15} />
                </button>
              </div>
            </article>
          ))}
        </div>

        <ToolsMarquee />
      </div>
    </section>
  );
}
