import React, { useEffect } from 'react';

export default function WorkDetailModal({ work, onClose }) {
  useEffect(() => {
    if (!work) return;
    function onKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [work, onClose]);

  if (!work) return null;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="work-detail-title"
      >
        <div className="modal-header">
          <div>
            <p className="work-role-line" style={{ marginBottom: '0.35rem' }}>
              {work.organization} ({work.period})
            </p>
            <h2 id="work-detail-title" className="modal-title">
              {work.title}
            </h2>
          </div>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={onClose}
            aria-label="Tutup detail pengalaman"
          >
            Tutup
          </button>
        </div>

        <p style={{ marginTop: 0, marginBottom: '1rem' }}>
          <strong>Peran:</strong> {work.role} | <strong>Kategori:</strong> {work.category}
        </p>

        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>{work.summary}</p>

        {work.responsibilities?.length > 0 && (
          <div style={{ marginBottom: '1.5rem' }}>
            <h3 className="subsection-title">Ruang Lingkup Tanggung Jawab</h3>
            <ul className="detail-list">
              {work.responsibilities.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>
          </div>
        )}

        {work.tools?.length > 0 && (
          <div>
            <h3 className="subsection-title">Perangkat & Kompetensi Terkait</h3>
            <div className="tools-row">
              {work.tools.map((tool) => (
                <span key={tool} className="tool-chip">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
