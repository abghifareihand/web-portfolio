import React, { useState } from 'react';
import {
  Mail,
  Copy,
  Check,
  ExternalLink,
  ArrowRight
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './TechIcons';
import { getPersonalData } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';

export default function ContactSection({ onShowToast }) {
  const { lang, t } = useLanguage();
  const personalData = getPersonalData(lang);
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [redirected, setRedirected] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalData.email);
    setCopied(true);
    if (onShowToast) {
      onShowToast(`${t('contact.copiedEmailToast')}${personalData.email}`);
    }
    setTimeout(() => setCopied(false), 2500);
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const buildSubject = () => {
    return encodeURIComponent(
      formData.name
        ? `[Portfolio Inquiry] From ${formData.name}`
        : '[Portfolio Inquiry] Collaboration / Opportunity'
    );
  };

  const buildBody = () => {
    const greeting = lang === 'id' ? 'Halo Abghi,' : 'Hi Abghi,';
    const nameLabel = lang === 'id' ? 'Nama:' : 'Name:';
    const emailLabel = 'Email:';
    const msgLabel = lang === 'id' ? 'Pesan:' : 'Message:';
    const defaultMsg =
      lang === 'id'
        ? 'Saya melihat portofolio mobile developer Anda dan tertarik untuk berdiskusi.'
        : 'I came across your mobile developer portfolio and would like to connect.';

    const lines = [
      greeting,
      '',
      formData.name ? `${nameLabel} ${formData.name}` : '',
      formData.email ? `${emailLabel} ${formData.email}` : '',
      '',
      msgLabel,
      formData.message || defaultMsg
    ].filter((line) => line !== null);

    return encodeURIComponent(lines.join('\n'));
  };

  const openGmail = () => {
    const subject = buildSubject();
    const body = buildBody();
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personalData.email)}&su=${subject}&body=${body}`;
    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
  };

  const openMailto = () => {
    const subject = buildSubject();
    const body = buildBody();
    window.location.href = `mailto:${personalData.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    openGmail();
    setRedirected(true);

    if (onShowToast) {
      onShowToast(t('contact.redirectingToast'));
    }
  };

  return (
    <section id="contact" className="section-wrapper">
      <div className="site-container">
        <div className="section-header">
          <h2 className="section-title">{t('contact.title')}</h2>
        </div>

        <div className="contact-layout">
          <div>
            <h3 className="contact-channels-heading">{t('contact.directChannels')}</h3>

            <div className="contact-channel-list">
              <button
                type="button"
                className="contact-channel-row"
                onClick={handleCopyEmail}
                title={copied ? t('contact.copied') : t('contact.copyEmail')}
              >
                <span className="contact-channel-left">
                  <Mail size={18} className="channel-icon" />
                  <span className="channel-text-content">
                    <span className="channel-category-label">{t('contact.emailDispatch')}</span>
                    <span className="channel-value-text">{personalData.email}</span>
                  </span>
                </span>
                {copied ? (
                  <Check size={16} className="channel-check-icon" />
                ) : (
                  <Copy size={16} className="channel-trailing-icon" />
                )}
              </button>

              <a
                href={personalData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel-row"
                title={t('contact.openLinkedin')}
              >
                <span className="contact-channel-left">
                  <LinkedinIcon size={18} className="channel-icon" />
                  <span className="channel-text-content">
                    <span className="channel-category-label">
                      {lang === 'id' ? 'JARINGAN PROFESIONAL' : 'PROFESSIONAL NETWORK'}
                    </span>
                    <span className="channel-value-text">linkedin.com/in/abghifareihand</span>
                  </span>
                </span>
                <ArrowRight size={16} className="channel-trailing-icon" />
              </a>

              <a
                href={personalData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel-row"
                title={t('contact.openGithub')}
              >
                <span className="contact-channel-left">
                  <GithubIcon size={18} className="channel-icon" />
                  <span className="channel-text-content">
                    <span className="channel-category-label">
                      {lang === 'id' ? 'REPOSITORI KODE' : 'CODE REPOSITORY'}
                    </span>
                    <span className="channel-value-text">github.com/abghifareihand</span>
                  </span>
                </span>
                <ArrowRight size={16} className="channel-trailing-icon" />
              </a>
            </div>
          </div>

          <div className="contact-form-panel">
            <h3 className="contact-form-title">{t('contact.sendViaGmail')}</h3>
            <p className="contact-form-subtitle">{t('contact.formSubtitle')}</p>

            {redirected ? (
              <div className="contact-redirect-box">
                <Check size={28} color="var(--status-ok)" style={{ marginBottom: '10px' }} />
                <h4 style={{ fontSize: '1.05rem', marginBottom: '6px' }}>
                  {lang === 'id' ? 'Jendela Compose Gmail Dibuka!' : 'Gmail Compose Window Triggered!'}
                </h4>
                <p style={{ fontSize: '0.9rem' }}>
                  {lang === 'id' ? (
                    <>
                      Draf pesan telah disiapkan untuk{' '}
                      <strong style={{ color: 'var(--text-primary)' }}>{personalData.email}</strong>.
                      Jika browser Anda memblokir popup, klik tombol di bawah:
                    </>
                  ) : (
                    <>
                      Your draft has been prepared for{' '}
                      <strong style={{ color: 'var(--text-primary)' }}>{personalData.email}</strong>.
                      If your browser blocked popups, click below:
                    </>
                  )}
                </p>

                <div className="contact-redirect-actions">
                  <button type="button" className="btn btn-primary btn-sm" onClick={openGmail}>
                    <ExternalLink size={14} />
                    <span>{lang === 'id' ? 'Buka di Gmail Web' : 'Open in Gmail Web'}</span>
                  </button>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={openMailto}>
                    <Mail size={14} />
                    <span>{lang === 'id' ? 'Buka Aplikasi Mail' : 'Open Mail App (mailto)'}</span>
                  </button>
                </div>

                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setRedirected(false)}
                >
                  {lang === 'id' ? 'Edit Pesan & Kirim Ulang' : 'Edit Message & Send Again'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-name">
                    {t('contact.fullName')}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder={t('contact.namePlaceholder')}
                    value={formData.name}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="contact-email">
                    {t('contact.emailAddress')}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder={t('contact.emailPlaceholder')}
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="contact-message">
                    {t('contact.messageDetails')}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    placeholder={t('contact.messagePlaceholder')}
                    value={formData.message}
                    onChange={handleChange}
                    className="form-textarea"
                    rows={4}
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                >
                  <span>{t('contact.btnSend')}</span>
                  <ExternalLink size={15} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
