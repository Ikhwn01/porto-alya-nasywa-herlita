import React from 'react';

export default function SkillsSection({ skills }) {
  return (
    <section id="kemampuan" className="section section-skills reveal-section">
      <div className="container">
        <div className="skills-intro">
          <div>
            <h2 className="section-heading">Kemampuan & Perangkat Kerja</h2>
            <p className="section-subcopy">
              Kompetensi teknis dan keterampilan kolaborasi yang diterapkan dalam tugas administrasi serta pemasaran.
            </p>
          </div>
        </div>

        <div className="skills-ledger">
          <div className="ledger-col">
            <h3 className="ledger-title">Kemampuan Teknis</h3>
            <ol className="ledger-list">
              {skills.technical.map((skill, idx) => (
                <li key={skill} className="ledger-item">
                  <span className="ledger-index" aria-hidden="true">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="ledger-text">{skill}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="ledger-col">
            <h3 className="ledger-title">Kemampuan Non-Teknis</h3>
            <ol className="ledger-list">
              {skills.nonTechnical.map((skill, idx) => (
                <li key={skill} className="ledger-item">
                  <span className="ledger-index" aria-hidden="true">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="ledger-text">{skill}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
