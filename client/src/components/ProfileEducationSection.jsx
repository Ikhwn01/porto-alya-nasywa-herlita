import React from 'react';

export default function ProfileEducationSection({ profile }) {
  return (
    <section id="profil" className="section section-profile reveal-section">
      <div className="container editorial-split">
        <div className="split-sticky">
          <h2 className="section-heading">Profil & Latar Belakang</h2>
          <p className="section-subcopy">
            Ringkasan karakter kerja, ketelitian administrasi, dan riwayat pendidikan formal.
          </p>
        </div>

        <div>
          <p className="profile-essay">{profile.summary}</p>

          <h3 className="subsection-title">Pendidikan</h3>
          <ul className="edu-list">
            {profile.education.map((edu) => (
              <li key={edu.id} className="edu-item">
                <div>
                  <h4 className="edu-school">{edu.institution}</h4>
                  <p className="edu-program">{edu.program}</p>
                </div>
                <span className="edu-period">{edu.period}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
