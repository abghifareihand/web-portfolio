import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const toolRows = [
  [
    {
      name: 'Flutter',
      icon: (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
          <path d="M14.3 2 4 12.3l3.2 3.2L20.7 2h-6.4z" fill="#47C5FB" />
          <path d="M14.3 11.4 8.8 16.9l3.2 3.2 5.5-5.5 3.2-3.2h-6.4z" fill="#47C5FB" />
          <path d="M12 20.1 14.3 22.4h6.4l-5.5-5.5L12 20.1z" fill="#00569E" />
          <path d="M8.8 16.9 12 13.7l3.2 3.2-3.2 3.2-3.2-3.2z" fill="#00B5F8" />
        </svg>
      )
    },
    {
      name: 'Dart',
      icon: (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
          <path d="M5.5 6.8 12.4 3l8.1 5.6v9.8l-7.2 2.6L5.5 14V6.8z" fill="#01579B" />
          <path d="M5.5 6.8 14.5 16l6-7.4L12.4 3 5.5 6.8z" fill="#40C4FF" />
          <path d="M5.5 6.8V14l7.8 7 1.2-5L5.5 6.8z" fill="#29B6F6" />
        </svg>
      )
    },
    {
      name: 'Figma',
      icon: (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
          <path d="M8.5 2A3.2 3.2 0 0 0 5.3 5.2 3.2 3.2 0 0 0 8.5 8.4H11.7V2H8.5z" fill="#F24E1E" />
          <path d="M11.7 2v6.4h3.2a3.2 3.2 0 1 0 0-6.4h-3.2z" fill="#FF7262" />
          <path d="M14.9 8.4a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4z" fill="#1ABCFE" />
          <path d="M8.5 8.4a3.2 3.2 0 0 0 0 6.4h3.2V8.4H8.5z" fill="#A259FF" />
          <path d="M8.5 14.8a3.2 3.2 0 1 0 3.2 3.2v-3.2H8.5z" fill="#0ACF83" />
        </svg>
      )
    },
    {
      name: 'Laravel',
      icon: (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#FF2D20" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3.5 5.2v10.6l5.2 3 5.2-3v-5l4 2.3 2.6-1.5V6.6L17.9 5l-2.6 1.6v4.6" />
          <path d="M3.5 5.2 6.1 3.7l2.6 1.5v5.6l-1 .6" />
          <path d="M8.7 18.8v-7.4L3.5 8.4" />
        </svg>
      )
    },
    {
      name: 'Node.js',
      icon: (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
          <path d="M12 2.2 20.5 7.1v9.8L12 21.8 3.5 16.9V7.1L12 2.2z" fill="#539E43" />
          <path d="M12 2.2v19.6l8.5-4.9V7.1L12 2.2z" fill="#6CC24A" opacity="0.85" />
          <path d="M9 14.5V9.5l6 5V9.5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    }
  ],
  [
    {
      name: 'MySQL',
      icon: (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
          <ellipse cx="12" cy="6.2" rx="7.2" ry="2.8" fill="#00758F" opacity="0.25" stroke="#38BDF8" strokeWidth="1.5" />
          <path d="M4.8 6.2v5.8c0 1.55 3.22 2.8 7.2 2.8s7.2-1.25 7.2-2.8V6.2" stroke="#38BDF8" strokeWidth="1.5" />
          <path d="M4.8 12v5.8c0 1.55 3.22 2.8 7.2 2.8s7.2-1.25 7.2-2.8V12" stroke="#F29111" strokeWidth="1.5" />
        </svg>
      )
    },
    {
      name: 'Firebase',
      icon: (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
          <path d="M5 18.2 7.4 3.8c.1-.6.9-.8 1.3-.2l2.6 4.7-6.3 9.9z" fill="#FFA000" />
          <path d="M5 18.2 15.8 7.4c.4-.4 1.1-.2 1.2.4l2 10.4L12 22l-7-3.8z" fill="#FFCA28" />
          <path d="m11.3 8.3 2.5-3.4c.3-.5 1-.4 1.2.1l4 13.2L12 22l-7-3.8 6.3-9.9z" fill="#F57C00" opacity="0.65" />
        </svg>
      )
    },
    {
      name: 'Supabase',
      icon: (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
          <path d="M13.3 21.3c-.5.6-1.5.3-1.5-.5V13h7.1c1 0 1.6 1.2.9 2l-6.5 6.3z" fill="#3ECF8E" />
          <path d="M10.7 2.7c.5-.6 1.5-.3 1.5.5V11H5.1c-1 0-1.6-1.2-.9-2l6.5-6.3z" fill="#249361" />
        </svg>
      )
    },
    {
      name: 'Vercel',
      icon: (
        <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
          <path d="M12 4 21.2 19.5H2.8L12 4z" />
        </svg>
      )
    },
    {
      name: 'Postman',
      icon: (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
          <circle cx="12" cy="12" r="9.2" fill="#FF6C37" />
          <path d="M15.8 8.2 9.4 14.6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M11.6 8.2h4.2v4.2" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    }
  ],
  [
    {
      name: 'GitHub',
      icon: (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.48 2 2 6.59 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-.89-.01-1.74-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.25C22 6.59 17.52 2 12 2z" />
        </svg>
      )
    },
    {
      name: 'GitLab',
      icon: (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
          <path d="M12 21 3.3 14.5l1.9-5.8L7.2 3l2.6 5.7h4.4L16.8 3l2 5.7 1.9 5.8L12 21z" fill="#FC6D26" />
          <path d="M12 21 8.8 14.5H3.3L12 21z" fill="#E24329" />
          <path d="M12 21l3.2-6.5h5.5L12 21z" fill="#E24329" />
          <path d="M8.8 14.5 12 21l3.2-6.5H8.8z" fill="#FCA326" />
        </svg>
      )
    },
    {
      name: 'Google Antigravity',
      icon: (uid) => (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
          <defs>
            <linearGradient id={`agy-grad-${uid}`} x1="4" y1="20" x2="20" y2="4" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="55%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#818CF8" />
            </linearGradient>
          </defs>
          <path
            d="M4.5 19.5c2.4-5.2 4.9-14.5 7.5-14.5s5.1 9.3 7.5 14.5c-1.8-1.4-3.7-4.5-7.5-4.5s-5.7 3.1-7.5 4.5z"
            fill={`url(#agy-grad-${uid})`}
          />
        </svg>
      )
    },
    {
      name: 'OpenCode',
      icon: (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
          <rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" strokeWidth="2.2" />
          <rect x="9" y="9" width="6" height="6" rx="1" fill="currentColor" opacity="0.55" />
        </svg>
      )
    },
    {
      name: '9Router',
      icon: (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
          <circle cx="6.2" cy="12" r="2.4" fill="#38BDF8" />
          <circle cx="17.8" cy="6.2" r="2.4" fill="#818CF8" />
          <circle cx="17.8" cy="17.8" r="2.4" fill="#34D399" />
          <path d="M8.5 10.9 15.5 7.3M8.5 13.1l7 3.6" stroke="#94A3B8" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      )
    }
  ]
];

export default function ToolsMarquee() {
  const { t } = useLanguage();

  return (
    <div className="tools-block" aria-label={t('tools.label')}>
      <div className="section-header">
        <h2 className="section-title">{t('tools.label')}</h2>
      </div>

      <div className="tools-marquee-rows">
        {toolRows.map((row, rowIdx) => {
          const repeatedHalf = [...row, ...row];

          return (
            <div key={rowIdx} className="tools-marquee-viewport">
              <div
                className={`tools-marquee-track ${rowIdx % 2 === 1 ? 'is-reverse' : ''}`}
              >
                {[0, 1].map((dupIdx) => (
                  <div
                    key={dupIdx}
                    className="tools-marquee-group"
                    aria-hidden={dupIdx === 1 ? 'true' : undefined}
                  >
                    {repeatedHalf.map((tool, itemIdx) => {
                      const uid = `${rowIdx}-${dupIdx}-${itemIdx}`;
                      return (
                        <div
                          key={`${uid}-${tool.name}`}
                          className="tool-logo-card"
                          data-reduced-hide={dupIdx === 0 && itemIdx >= row.length ? 'true' : undefined}
                        >
                          <span className="tool-logo-tile" aria-hidden="true">
                            {typeof tool.icon === 'function' ? tool.icon(uid) : tool.icon}
                          </span>
                          <span className="tool-logo-name">{tool.name}</span>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
