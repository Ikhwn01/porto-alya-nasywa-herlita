import React from 'react';

export default function HeroSection({ profile, onOpenPhotoManager }) {
  const latestEducation = profile.education?.[0];

  return (
    <section id="top" className="section section-hero">
      <div className="container hero-grid">
        <div>
          <p className="hero-kicker">{profile.statusLabel}</p>
          <h1 className="hero-title">{profile.fullName}</h1>
          <p className="hero-lead">{profile.headline}</p>

          <div className="hero-actions">
            <a href="#kontak" className="btn btn-primary">
              Hubungi Alya
            </a>
            <a
              href={profile.cvDataUrl || '/CV-Alya-Nasywa-Herlita.pdf'}
              download="CV-Alya-Nasywa-Herlita.pdf"
              className="btn btn-secondary"
            >
              Unduh CV (PDF)
            </a>
          </div>

          <div className="hero-meta-bar">
            <div>
              <span className="meta-label">Domisili</span>
              <span className="meta-value">{profile.location}</span>
            </div>
            <div>
              <span className="meta-label">Pendidikan</span>
              <span className="meta-value">
                {latestEducation
                  ? `${latestEducation.institution} (${latestEducation.period})`
                  : 'S1 Manajemen'}
              </span>
            </div>
          </div>
        </div>

        <figure className="portrait-figure">
          <div className={`portrait-frame ${profile.photoDataUrl ? 'has-photo' : ''}`}>
            {profile.photoDataUrl ? (
              <img
                src={profile.photoDataUrl}
                alt={`Foto profil ${profile.fullName}`}
                className="portrait-img"
              />
            ) : (
              <>
                <span className="portrait-monogram" aria-hidden="true">
                  AN
                </span>
                <span className="portrait-placeholder-tag">[FOTO PROFIL]</span>
                <p className="portrait-placeholder-note">
                  Belum ada foto yang diunggah. Anda dapat menambahkan foto asli melalui panel Kelola.
                </p>
                <button
                  type="button"
                  className="btn btn-ghost"
                  style={{ marginTop: '1rem' }}
                  onClick={onOpenPhotoManager}
                >
                  Unggah Foto Profil
                </button>
              </>
            )}
          </div>
          <figcaption className="portrait-caption">
            <span>{profile.fullName}</span>
            <span>{profile.location}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
