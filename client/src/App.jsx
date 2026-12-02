import React, { useCallback, useEffect, useState } from 'react';
import { fetchPortfolio } from './api.js';
import ContactSection from './components/ContactSection.jsx';
import ExperienceSection from './components/ExperienceSection.jsx';
import Header from './components/Header.jsx';
import HeroSection from './components/HeroSection.jsx';
import ManageDrawer from './components/ManageDrawer.jsx';
import ProfileEducationSection from './components/ProfileEducationSection.jsx';
import SkillsSection from './components/SkillsSection.jsx';
import WorkDetailModal from './components/WorkDetailModal.jsx';

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('alya-porto-theme') || 'light';
  });
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedWork, setSelectedWork] = useState(null);
  const [managerState, setManagerState] = useState({ open: false, tab: 'works' });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('alya-porto-theme', theme);
  }, [theme]);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchPortfolio();
      setPortfolio(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    if (!portfolio) return;
    const nodes = document.querySelectorAll('.reveal-section');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [portfolio]);

  function toggleTheme() {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        Langsung ke konten utama
      </a>

      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenManager={(tab = 'works') => setManagerState({ open: true, tab })}
      />

      <main id="main-content">
        {loading && !portfolio && (
          <div className="container" style={{ paddingBlock: '5rem' }}>
            <div className="status-box" role="status" aria-live="polite">
              <span>Memuat portofolio Alya Nasywa Herlita...</span>
            </div>
          </div>
        )}

        {!loading && error && !portfolio && (
          <div className="container" style={{ paddingBlock: '5rem' }}>
            <div className="status-box is-error" role="alert">
              <span>Gagal memuat data portofolio ({error}).</span>
              <button type="button" className="btn btn-secondary" onClick={loadData}>
                Coba Muat Ulang
              </button>
            </div>
          </div>
        )}

        {portfolio && (
          <>
            <HeroSection
              profile={portfolio.profile}
              onOpenPhotoManager={() => setManagerState({ open: true, tab: 'profile' })}
            />
            <ProfileEducationSection profile={portfolio.profile} />
            <ExperienceSection
              works={portfolio.works}
              loading={loading}
              error={error}
              onRetry={loadData}
              onSelectWork={(work) => setSelectedWork(work)}
              onOpenAddWork={() => setManagerState({ open: true, tab: 'works' })}
            />
            <SkillsSection skills={portfolio.profile.skills} />
            <ContactSection profile={portfolio.profile} />
          </>
        )}
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>
            {portfolio?.profile?.fullName || 'Alya Nasywa Herlita'} | Kota Depok, Jawa Barat
          </span>
          <div className="footer-links">
            <a href="#profil">Profil</a>
            <a href="#pengalaman">Pengalaman</a>
            <a href="#kemampuan">Kemampuan</a>
            <a href="#kontak">Kontak</a>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => setManagerState({ open: true, tab: 'works' })}
            >
              Kelola Portofolio
            </button>
          </div>
        </div>
      </footer>

      <WorkDetailModal work={selectedWork} onClose={() => setSelectedWork(null)} />

      {portfolio && (
        <ManageDrawer
          isOpen={managerState.open}
          initialTab={managerState.tab}
          profile={portfolio.profile}
          works={portfolio.works}
          onClose={() => setManagerState({ open: false, tab: 'works' })}
          onProfileUpdated={(nextProfile) =>
            setPortfolio((prev) => ({ ...prev, profile: nextProfile }))
          }
          onWorksUpdated={(nextWorks) =>
            setPortfolio((prev) => ({ ...prev, works: nextWorks }))
          }
        />
      )}
    </>
  );
}
