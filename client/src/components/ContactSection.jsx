import React, { useState } from 'react';
import { sendMessage } from '../api.js';

export default function ContactSection({ profile }) {
  const [form, setForm] = useState({
    senderName: '',
    senderEmail: '',
    subject: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const telHref = `tel:${profile.phone.replace(/[^+\d]/g, '')}`;

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setFeedback(null);

    if (!form.senderName.trim() || !form.senderEmail.trim() || !form.message.trim()) {
      setFeedback({
        type: 'error',
        text: 'Periksa kembali formulir: nama, alamat email, dan isi pesan wajib diisi.'
      });
      return;
    }

    setSubmitting(true);
    try {
      await sendMessage({
        senderName: form.senderName.trim(),
        senderEmail: form.senderEmail.trim(),
        subject: form.subject.trim(),
        message: form.message.trim()
      });
      setFeedback({
        type: 'success',
        text: 'Terkirim: pesan Anda telah diterima dan akan segera ditinjau.'
      });
      setForm({ senderName: '', senderEmail: '', subject: '', message: '' });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: `Gagal mengirim: ${err.message}`
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="kontak" className="section section-contact reveal-section">
      <div className="container contact-grid">
        <div>
          <h2 className="section-heading">Kontak & Korespondensi</h2>
          <p className="section-subcopy">
            Terbuka untuk peluang kerja di bidang administrasi, operasional, pemasaran digital, maupun kolaborasi proyek.
          </p>

          <ul className="contact-list">
            <li className="contact-item">
              <span className="contact-item-label">Telepon / WhatsApp</span>
              <a href={telHref} className="contact-item-link">
                {profile.phone}
              </a>
            </li>
            <li className="contact-item">
              <span className="contact-item-label">Surat Elektronik</span>
              <a href={`mailto:${profile.email}`} className="contact-item-link">
                {profile.email}
              </a>
            </li>
            <li className="contact-item">
              <span className="contact-item-label">Domisili</span>
              <span className="meta-value" style={{ paddingBlock: '0.45rem' }}>
                {profile.location}
              </span>
            </li>
          </ul>
        </div>

        <div className="contact-form-card">
          <h3 className="ledger-title" style={{ marginBottom: '0.5rem' }}>
            Kirim Pesan Langsung
          </h3>
          <p className="section-subcopy" style={{ marginBottom: '1.5rem' }}>
            Silakan isi formulir berikut untuk mengirim pesan atau undangan wawancara.
          </p>

          <form onSubmit={handleSubmit} className="form-stack" noValidate>
            <div className="form-row-2">
              <div className="field-group">
                <label htmlFor="senderName" className="field-label">
                  Nama Anda
                </label>
                <input
                  id="senderName"
                  name="senderName"
                  type="text"
                  className="field-input"
                  placeholder="Nama lengkap Anda"
                  value={form.senderName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="field-group">
                <label htmlFor="senderEmail" className="field-label">
                  Alamat Email
                </label>
                <input
                  id="senderEmail"
                  name="senderEmail"
                  type="email"
                  className="field-input"
                  placeholder="nama@contoh.com"
                  value={form.senderEmail}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="subject" className="field-label">
                Subjek (Opsional)
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                className="field-input"
                placeholder="Contoh: Undangan wawancara staf administrasi"
                value={form.subject}
                onChange={handleChange}
              />
            </div>

            <div className="field-group">
              <label htmlFor="message" className="field-label">
                Pesan
              </label>
              <textarea
                id="message"
                name="message"
                className="field-textarea"
                placeholder="Tuliskan pesan atau detail posisi yang ingin didiskusikan..."
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            {feedback && (
              <div
                className={`status-box ${feedback.type === 'success' ? 'is-success' : 'is-error'}`}
                role={feedback.type === 'error' ? 'alert' : 'status'}
                aria-live="polite"
              >
                <span>{feedback.text}</span>
              </div>
            )}

            <div>
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? 'Mengirim Pesan...' : 'Kirim Pesan'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
