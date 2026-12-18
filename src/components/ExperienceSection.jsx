import React from 'react';
import { getExperienceData, getEducationData } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';

export default function ExperienceSection() {
  const { lang, t } = useLanguage();
  const experienceData = getExperienceData(lang);
  const educationData = getEducationData(lang);

  return (
    <section id="experience" className="section-wrapper">
      <div className="site-container">
        <div className="section-header">
          <h2 className="section-title">{t('experience.title')}</h2>
        </div>

        <div className="ledger-list">
          {experienceData.map((item, index) => (
            <article key={index} className="ledger-item">
              <div className="ledger-meta">
                <span className="ledger-period">{item.period}</span>
                <span className="ledger-org">{item.company}</span>
                <span className="ledger-submeta">
                  {item.location} &bull; {item.type}
                </span>
              </div>

              <div className="ledger-body">
                <h3 className="ledger-role">{item.role}</h3>
                <p className="ledger-desc">{item.description}</p>

                <ul className="ledger-achievements">
                  {item.achievements.map((ach, idx) => (
                    <li key={idx}>{ach}</li>
                  ))}
                </ul>

                <div className="ledger-stack">
                  {item.stack.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="education-block">
          <div className="section-header education-header">
            <h3 className="section-title">{t('experience.educationHeading')}</h3>
          </div>

          <div className="ledger-list">
            {educationData.map((edu, idx) => (
              <article key={idx} className="ledger-item">
                <div className="ledger-meta">
                  <span className="ledger-period">{edu.period}</span>
                  <span className="ledger-org">{edu.institution}</span>
                  <span className="ledger-submeta">
                    {edu.location} &bull; {edu.status}
                  </span>
                </div>

                <div className="ledger-body">
                  <h4 className="ledger-role">
                    {edu.degree} &mdash; {edu.major}
                  </h4>
                  <p className="ledger-desc">{edu.description}</p>

                  <div className="ledger-stack">
                    {edu.highlights.map((topic) => (
                      <span key={topic} className="tech-tag">
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
