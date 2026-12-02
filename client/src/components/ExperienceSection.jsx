import React, { useMemo, useState } from 'react';

const CATEGORIES = ['Semua', 'Administrasi', 'Operasional', 'Pemasaran', 'Kreatif'];

export default function ExperienceSection({
  works,
  loading,
  error,
  onRetry,
  onSelectWork,
  onOpenAddWork
}) {
  const [activeCategory, setActiveCategory] = useState('Semua');

  const filteredWorks = useMemo(() => {
    if (activeCategory === 'Semua') return works;
    return works.filter((item) => item.category === activeCategory);
  }, [works, activeCategory]);

  return (
    <section id="pengalaman" className="section section-works reveal-section">
      <div className="container">
        <div className="works-header">
          <div>
            <h2 className="section-heading">Arsip Pengalaman & Karya</h2>
            <p className="section-subcopy">
              Catatan peran kerja nyata, magang instansi, dan inisiatif usaha yang pernah dijalankan.
            </p>
          </div>

          <div className="filter-group" role="group" aria-label="Filter kategori pengalaman">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className={`filter-btn ${activeCategory === category ? 'is-active' : ''}`}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {loading && (
          <div className="status-box" role="status" aria-live="polite">
            <span>Memuat arsip pengalaman dan karya...</span>
          </div>
        )}

        {!loading && error && (
          <div className="status-box is-error" role="alert">
            <span>Gagal memuat arsip: {error}</span>
            <button type="button" className="btn btn-secondary" onClick={onRetry}>
              Coba Muat Ulang
            </button>
          </div>
        )}

        {!loading && !error && filteredWorks.length === 0 && (
          <div className="status-box">
            <span>
              Belum ada catatan pengalaman atau karya pada kategori {activeCategory}. Pilih kategori lain atau tambahkan catatan baru.
            </span>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {activeCategory !== 'Semua' && (
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setActiveCategory('Semua')}
                >
                  Tampilkan Semua
                </button>
              )}
              <button type="button" className="btn btn-primary" onClick={onOpenAddWork}>
                Tambah Catatan Karya
              </button>
            </div>
          </div>
        )}

        {!loading && !error && filteredWorks.length > 0 && (
          <div className="works-index">
            {filteredWorks.map((item, idx) => (
              <article key={item.id} className="work-row">
                <div className="work-num" aria-hidden="true">
                  {String(idx + 1).padStart(2, '0')}
                </div>

                <div className="work-meta-col">
                  <p className="work-org">{item.organization}</p>
                  <p className="work-period">{item.period}</p>
                  <span className="work-category-label">{item.category}</span>
                </div>

                <div className="work-body-col">
                  <p className="work-role-line">{item.role}</p>
                  <h3 className="work-title">{item.title}</h3>
                  <p className="work-summary">{item.summary}</p>
                </div>

                <div className="work-action-col">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => onSelectWork(item)}
                  >
                    Lihat Detail
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
