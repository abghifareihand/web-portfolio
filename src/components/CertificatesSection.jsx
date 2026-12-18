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
              const previewSrc = cert.image;
              const pdfHref = cert.pdfUrl || (previewSrc && previewSrc.toLowerCase().endsWith('.pdf') ? previewSrc : null);
              const credentialHref = cert.credentialUrl || pdfHref;
              const isImagePreview = Boolean(previewSrc && !previewSrc.toLowerCase().endsWith('.pdf'));

              return (
                <article key={cert.id} className="certificate-card">
                  {isImagePreview ? (
                    <button
                      type="button"
                      className="certificate-preview-btn"
                      onClick={() => onOpenLightbox && onOpenLightbox(cert, [previewSrc], 0)}
                      aria-label={`${cert.issuer} — ${t('certificates.previewCertificate')}`}
                    >
                      <img
                        src={previewSrc}
                        alt={cert.title || cert.issuer}
                        loading="lazy"
                      />
                    </button>
                  ) : pdfHref ? (
                    <a
                      href={pdfHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="certificate-pdf-link"
                    >
                      <FileText size={18} />
                      <span>{t('certificates.openPdf')}</span>
                      <ExternalLink size={14} />
                    </a>
                  ) : null}

                  <div className="certificate-body">
                    <span className="certificate-issuer">{cert.issuer}</span>

                    {(pdfHref || credentialHref) && (
                      <div className="certificate-actions">
                        {pdfHref && (
                          <a
                            href={pdfHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="certificate-action-link certificate-action-secondary"
                          >
                            <FileText size={14} />
                            <span>{t('certificates.openPdf')}</span>
                          </a>
                        )}

                        {credentialHref && (
                          <a
                            href={credentialHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="certificate-action-link"
                          >
                            <span>{t('certificates.verifyCredential')}</span>
                            <ExternalLink size={14} />
                          </a>
                        )}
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
