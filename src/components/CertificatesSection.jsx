import React from 'react';
import { Award, ExternalLink, FileText } from 'lucide-react';
import { getCertificatesData } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';

export default function CertificatesSection({ onOpenLightbox }) {
  const { lang, t } = useLanguage();
  const certificates = getCertificatesData(lang);

  return (
    <section id="certificates" className="section-wrapper">
      <div className="site-container">
        <div className="section-header">
          <h2 className="section-title">{t('certificates.title')}</h2>
        </div>

        {certificates.length === 0 ? (
          <div className="certificates-empty">
            <Award size={20} className="certificates-empty-icon" />
            <div>
              <h3>{t('certificates.emptyTitle')}</h3>
              <p>{t('certificates.emptyDesc')}</p>
            </div>
          </div>
        ) : (
          <div className="certificates-grid">
            {certificates.map((cert) => {
              const isPdf = Boolean(cert.image && cert.image.toLowerCase().endsWith('.pdf'));

              return (
                <article key={cert.id} className="certificate-card">
                  {cert.image && (
                    isPdf ? (
                      <a
                        href={cert.image}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="certificate-pdf-link"
                      >
                        <FileText size={18} />
                        <span>{t('certificates.openPdf')}</span>
                        <ExternalLink size={14} />
                      </a>
                    ) : (
                      <button
                        type="button"
                        className="certificate-preview-btn"
                        onClick={() => onOpenLightbox && onOpenLightbox(cert, [cert.image], 0)}
                        aria-label={`${cert.title} — ${t('certificates.previewCertificate')}`}
                      >
                        <img
                          src={cert.image}
                          alt={cert.title}
                          loading="lazy"
                        />
                      </button>
                    )
                  )}

                  <div className="certificate-body">
                    <div className="certificate-meta">
                      <span className="certificate-issuer">{cert.issuer}</span>
                      {cert.issueDate && (
                        <span className="certificate-date">
                          {t('certificates.issuedLabel')} {cert.issueDate}
                        </span>
                      )}
                    </div>

                    <h3 className="certificate-title">{cert.title}</h3>

                    {cert.credentialId && (
                      <p className="certificate-cred-id">
                        {t('certificates.credentialIdLabel')}: {cert.credentialId}
                      </p>
                    )}

                    {cert.credentialUrl && (
                      <div className="certificate-footer">
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="certificate-verify-link"
                        >
                          <span>{t('certificates.verifyCredential')}</span>
                          <ExternalLink size={14} />
                        </a>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
