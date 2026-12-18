import React, { useState, useEffect, useRef, useMemo } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import CertificatesSection from './components/CertificatesSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import SpecsPreviewModal from './components/SpecsPreviewModal';
import CaseStudyPage from './components/CaseStudyPage';
import FullscreenLightbox from './components/FullscreenLightbox';
import { CheckCircle2 } from 'lucide-react';
import { getProjectsData } from './data/portfolioData';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import './App.css';

function getCaseStudyIdFromHash(hash) {
  if (hash && hash.startsWith('#case-study/')) {
    return hash.replace('#case-study/', '');
  }
  return null;
}

function PortfolioApp() {
  const { lang } = useLanguage();
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  const [hash, setHash] = useState(() => window.location.hash);
  const [specsModalProjectId, setSpecsModalProjectId] = useState(null);
  const [lightboxConfig, setLightboxConfig] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0b0f17' : '#fafaf9');
    }
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const currentProjects = useMemo(() => getProjectsData(lang), [lang]);
  const caseStudyId = getCaseStudyIdFromHash(hash);
  const activeCaseStudy = caseStudyId
    ? currentProjects.find((p) => p.id === caseStudyId) || null
    : null;
  const specsModalProject = specsModalProjectId
    ? currentProjects.find((p) => p.id === specsModalProjectId) || null
    : null;

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const showToast = (message) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToastMessage(message);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  const handleOpenCaseStudy = (project) => {
    setSpecsModalProjectId(null);
    const nextHash = `#case-study/${project.id}`;
    window.location.hash = nextHash;
    setHash(nextHash);
  };

  const handleNavigateSection = (sectionId = 'projects') => {
    const targetHash = `#${sectionId}`;
    window.history.pushState(null, '', `${window.location.pathname}${targetHash}`);
    setHash(targetHash);
    requestAnimationFrame(() => {
      const elem = document.getElementById(sectionId);
      if (elem) {
        elem.scrollIntoView({ behavior: 'smooth' });
      }
    });
  };

  return (
    <div className="portfolio-app">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        isCaseStudyOpen={Boolean(activeCaseStudy)}
        onNavigateSection={handleNavigateSection}
      />

      <main>
        {activeCaseStudy ? (
          <CaseStudyPage
            project={activeCaseStudy}
            onBack={() => handleNavigateSection('projects')}
            onOpenLightbox={(proj, idx) =>
              setLightboxConfig({
                images: proj.screenshots || [],
                title: proj.title,
                initialIndex: idx
              })
            }
          />
        ) : (
          <>
            <Hero onShowToast={showToast} />
            <ProjectsSection
              onOpenSpecs={(p) => setSpecsModalProjectId(p.id)}
              onOpenCaseStudy={handleOpenCaseStudy}
            />
            <ExperienceSection />
            <CertificatesSection
              onOpenLightbox={(cert, images, idx = 0) =>
                setLightboxConfig({
                  images,
                  title: cert.title,
                  initialIndex: idx
                })
              }
            />
            <ContactSection onShowToast={showToast} />
          </>
        )}
      </main>

      <Footer />

      {specsModalProject && (
        <SpecsPreviewModal
          project={specsModalProject}
          onClose={() => setSpecsModalProjectId(null)}
          onOpenCaseStudy={handleOpenCaseStudy}
        />
      )}

      {lightboxConfig && (
        <FullscreenLightbox
          key={`${lightboxConfig.title}-${lightboxConfig.initialIndex}`}
          images={lightboxConfig.images}
          title={lightboxConfig.title}
          initialIndex={lightboxConfig.initialIndex}
          onClose={() => setLightboxConfig(null)}
        />
      )}

      {toastMessage && (
        <div className="toast-notice" role="status" aria-live="polite">
          <CheckCircle2 size={16} color="var(--accent)" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <PortfolioApp />
    </LanguageProvider>
  );
}
