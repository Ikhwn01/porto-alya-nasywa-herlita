import React, { useEffect, useState } from 'react';

const NAV_ITEMS = [
  { href: '#profil', label: 'Profil' },
  { href: '#pengalaman', label: 'Pengalaman' },
  { href: '#kemampuan', label: 'Kemampuan' },
  { href: '#kontak', label: 'Kontak' }
];

export default function Header({ theme, onToggleTheme, onOpenManager }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    function onKeyDown(event) {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand-mark">
          Alya N. Herlita
        </a>

        <nav className="desktop-nav" aria-label="Navigasi utama">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={onToggleTheme}
            aria-pressed={theme === 'dark'}
            aria-label={theme === 'dark' ? 'Beralih ke mode terang' : 'Beralih ke mode gelap'}
          >
            {theme === 'dark' ? 'Mode Terang' : 'Mode Gelap'}
          </button>

          <button
            type="button"
            className="btn btn-secondary btn-manage-desktop"
            onClick={() => onOpenManager('works')}
          >
            Kelola
          </button>

          <button
            type="button"
            className="btn btn-secondary mobile-menu-btn"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? 'Tutup' : 'Menu'}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          className="mobile-nav-panel"
          aria-label="Navigasi seluler"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="mobile-nav-link"
              onClick={() => setMobileOpen(false)}
            >
              <span>{item.label}</span>
            </a>
          ))}
          <button
            type="button"
            className="btn btn-primary"
            style={{ marginTop: '0.65rem' }}
            onClick={() => {
              setMobileOpen(false);
              onOpenManager('works');
            }}
          >
            Kelola Konten & Pesan
          </button>
        </nav>
      )}
    </header>
  );
}
