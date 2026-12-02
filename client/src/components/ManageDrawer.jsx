import React, { useEffect, useState } from 'react';
import {
  createWork,
  deleteMessage,
  deleteWork,
  fetchMessages,
  updateProfile,
  updateWork
} from '../api.js';

const EMPTY_WORK_FORM = {
  title: '',
  organization: '',
  role: '',
  period: '',
  category: 'Administrasi',
  summary: '',
  responsibilitiesText: '',
  toolsText: ''
};

export default function ManageDrawer({
  isOpen,
  initialTab,
  profile,
  works,
  onClose,
  onProfileUpdated,
  onWorksUpdated
}) {
  const [activeTab, setActiveTab] = useState(initialTab || 'works');
  const [editingWorkId, setEditingWorkId] = useState(null);
  const [workForm, setWorkForm] = useState(EMPTY_WORK_FORM);
  const [workStatus, setWorkStatus] = useState(null);
  const [workBusy, setWorkBusy] = useState(false);

  const [profileForm, setProfileForm] = useState({
    fullName: profile.fullName,
    headline: profile.headline,
    statusLabel: profile.statusLabel,
    summary: profile.summary,
    phone: profile.phone,
    email: profile.email,
    location: profile.location,
    photoDataUrl: profile.photoDataUrl,
    cvDataUrl: profile.cvDataUrl || '/CV-Alya-Nasywa-Herlita.pdf'
  });
  const [profileStatus, setProfileStatus] = useState(null);
  const [profileBusy, setProfileBusy] = useState(false);

  const [messages, setMessages] = useState([]);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [messagesError, setMessagesError] = useState(null);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab || 'works');
      setProfileForm({
        fullName: profile.fullName,
        headline: profile.headline,
        statusLabel: profile.statusLabel,
        summary: profile.summary,
        phone: profile.phone,
        email: profile.email,
        location: profile.location,
        photoDataUrl: profile.photoDataUrl,
        cvDataUrl: profile.cvDataUrl || '/CV-Alya-Nasywa-Herlita.pdf'
      });
    }
  }, [isOpen, initialTab, profile]);

  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  async function loadInbox() {
    setMessagesLoading(true);
    setMessagesError(null);
    try {
      const list = await fetchMessages();
      setMessages(list);
    } catch (err) {
      setMessagesError(err.message);
    } finally {
      setMessagesLoading(false);
    }
  }

  useEffect(() => {
    if (isOpen && activeTab === 'messages') {
      loadInbox();
    }
  }, [isOpen, activeTab]);

  if (!isOpen) return null;

  function startEditWork(work) {
    setEditingWorkId(work.id);
    setWorkStatus(null);
    setWorkForm({
      title: work.title,
      organization: work.organization,
      role: work.role,
      period: work.period,
      category: work.category,
      summary: work.summary,
      responsibilitiesText: (work.responsibilities || []).join('\n'),
      toolsText: (work.tools || []).join(', ')
    });
  }

  function resetWorkForm() {
    setEditingWorkId(null);
    setWorkForm(EMPTY_WORK_FORM);
  }

  async function handleSaveWork(event) {
    event.preventDefault();
    setWorkStatus(null);
    setWorkBusy(true);

    const payload = {
      title: workForm.title.trim(),
      organization: workForm.organization.trim(),
      role: workForm.role.trim(),
      period: workForm.period.trim(),
      category: workForm.category,
      summary: workForm.summary.trim(),
      responsibilities: workForm.responsibilitiesText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      tools: workForm.toolsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
    };

    try {
      if (editingWorkId) {
        const updated = await updateWork(editingWorkId, payload);
        onWorksUpdated(works.map((w) => (w.id === editingWorkId ? updated : w)));
        setWorkStatus({ type: 'success', text: 'Perubahan catatan berhasil disimpan.' });
      } else {
        const created = await createWork(payload);
        onWorksUpdated([created, ...works]);
        setWorkStatus({ type: 'success', text: 'Catatan pengalaman atau karya baru berhasil ditambahkan.' });
      }
      resetWorkForm();
    } catch (err) {
      setWorkStatus({ type: 'error', text: err.message });
    } finally {
      setWorkBusy(false);
    }
  }

  async function handleDeleteWork(id) {
    setWorkStatus(null);
    try {
      await deleteWork(id);
      onWorksUpdated(works.filter((w) => w.id !== id));
      if (editingWorkId === id) resetWorkForm();
      setWorkStatus({ type: 'success', text: 'Entri berhasil dihapus dari arsip.' });
    } catch (err) {
      setWorkStatus({ type: 'error', text: err.message });
    }
  }

  function handlePhotoFileChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      setProfileStatus({
        type: 'error',
        text: 'Ukuran file foto maksimal 3 MB agar unggahan tetap ringan.'
      });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setProfileForm((prev) => ({ ...prev, photoDataUrl: reader.result }));
      setProfileStatus(null);
    };
    reader.readAsDataURL(file);
  }

  function handleCvFileChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.type !== 'application/pdf') {
      setProfileStatus({
        type: 'error',
        text: 'File CV harus berformat PDF.'
      });
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setProfileStatus({
        type: 'error',
        text: 'Ukuran file CV PDF maksimal 5 MB.'
      });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setProfileForm((prev) => ({ ...prev, cvDataUrl: reader.result }));
      setProfileStatus(null);
    };
    reader.readAsDataURL(file);
  }

  async function handleSaveProfile(event) {
    event.preventDefault();
    setProfileStatus(null);
    setProfileBusy(true);
    try {
      const updated = await updateProfile(profileForm);
      onProfileUpdated(updated);
      setProfileStatus({ type: 'success', text: 'Data profil dan foto berhasil diperbarui.' });
    } catch (err) {
      setProfileStatus({ type: 'error', text: err.message });
    } finally {
      setProfileBusy(false);
    }
  }

  async function handleDeleteMessage(id) {
    try {
      await deleteMessage(id);
      setMessages((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setMessagesError(err.message);
    }
  }

  return (
    <div
      className="modal-backdrop is-drawer"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="manage-drawer-title"
      >
        <div className="modal-header">
          <div>
            <h2 id="manage-drawer-title" className="modal-title">
              Kelola Portofolio & Pesan
            </h2>
          </div>
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Tutup
          </button>
        </div>

        <div className="tab-bar" role="tablist" aria-label="Menu pengelolaan">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'works'}
            className={`filter-btn ${activeTab === 'works' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('works')}
          >
            Pengalaman & Karya ({works.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'profile'}
            className={`filter-btn ${activeTab === 'profile' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            Profil & Foto
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'messages'}
            className={`filter-btn ${activeTab === 'messages' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('messages')}
          >
            Pesan Masuk
          </button>
        </div>

        {activeTab === 'works' && (
          <div>
            <form onSubmit={handleSaveWork} className="form-stack" style={{ marginBottom: '2rem' }}>
              <h3 className="ledger-title" style={{ marginBottom: '0.25rem' }}>
                {editingWorkId ? 'Ubah Catatan Pengalaman' : 'Tambah Pengalaman atau Karya Baru'}
              </h3>

              <div className="field-group">
                <label htmlFor="work-title" className="field-label">
                  Judul Pengalaman / Karya
                </label>
                <input
                  id="work-title"
                  className="field-input"
                  placeholder="Contoh: Desain Konten Promosi Produk"
                  value={workForm.title}
                  onChange={(e) => setWorkForm((p) => ({ ...p, title: e.target.value }))}
                  required
                />
              </div>

              <div className="form-row-2">
                <div className="field-group">
                  <label htmlFor="work-org" className="field-label">
                    Instansi / Usaha
                  </label>
                  <input
                    id="work-org"
                    className="field-input"
                    placeholder="Nama instansi atau usaha"
                    value={workForm.organization}
                    onChange={(e) => setWorkForm((p) => ({ ...p, organization: e.target.value }))}
                    required
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="work-role" className="field-label">
                    Peran / Jabatan
                  </label>
                  <input
                    id="work-role"
                    className="field-input"
                    placeholder="Contoh: Staf Administrasi"
                    value={workForm.role}
                    onChange={(e) => setWorkForm((p) => ({ ...p, role: e.target.value }))}
                    required
                  />
                </div>
              </div>

              <div className="form-row-2">
                <div className="field-group">
                  <label htmlFor="work-period" className="field-label">
                    Periode
                  </label>
                  <input
                    id="work-period"
                    className="field-input"
                    placeholder="Contoh: Januari - Juni 2026"
                    value={workForm.period}
                    onChange={(e) => setWorkForm((p) => ({ ...p, period: e.target.value }))}
                    required
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="work-category" className="field-label">
                    Kategori
                  </label>
                  <select
                    id="work-category"
                    className="field-select"
                    value={workForm.category}
                    onChange={(e) => setWorkForm((p) => ({ ...p, category: e.target.value }))}
                  >
                    <option value="Administrasi">Administrasi</option>
                    <option value="Operasional">Operasional</option>
                    <option value="Pemasaran">Pemasaran</option>
                    <option value="Kreatif">Kreatif</option>
                  </select>
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="work-summary" className="field-label">
                  Ringkasan Pekerjaan
                </label>
                <textarea
                  id="work-summary"
                  className="field-textarea"
                  placeholder="Jelaskan tugas utama dan kontribusi secara ringkas..."
                  value={workForm.summary}
                  onChange={(e) => setWorkForm((p) => ({ ...p, summary: e.target.value }))}
                  required
                />
              </div>

              <div className="field-group">
                <label htmlFor="work-resp" className="field-label">
                  Poin Tanggung Jawab (satu poin per baris)
                </label>
                <textarea
                  id="work-resp"
                  className="field-textarea"
                  style={{ minHeight: '85px' }}
                  placeholder="Contoh: Menyusun laporan mingguan&#10;Mengarsipkan dokumen masuk"
                  value={workForm.responsibilitiesText}
                  onChange={(e) =>
                    setWorkForm((p) => ({ ...p, responsibilitiesText: e.target.value }))
                  }
                />
              </div>

              <div className="field-group">
                <label htmlFor="work-tools" className="field-label">
                  Perangkat / Keahlian (pisahkan dengan koma)
                </label>
                <input
                  id="work-tools"
                  className="field-input"
                  placeholder="Contoh: Microsoft Excel, Canva, Meta Ads"
                  value={workForm.toolsText}
                  onChange={(e) => setWorkForm((p) => ({ ...p, toolsText: e.target.value }))}
                />
              </div>

              {workStatus && (
                <div
                  className={`status-box ${workStatus.type === 'success' ? 'is-success' : 'is-error'}`}
                  role={workStatus.type === 'error' ? 'alert' : 'status'}
                >
                  <span>{workStatus.text}</span>
                </div>
              )}

              <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                <button type="submit" className="btn btn-primary" disabled={workBusy}>
                  {workBusy
                    ? 'Menyimpan...'
                    : editingWorkId
                      ? 'Simpan Perubahan'
                      : 'Tambahkan ke Arsip'}
                </button>
                {editingWorkId && (
                  <button type="button" className="btn btn-ghost" onClick={resetWorkForm}>
                    Batal Ubah
                  </button>
                )}
              </div>
            </form>

            <h3 className="subsection-title">Daftar Arsip Saat Ini</h3>
            {works.length === 0 ? (
              <div className="status-box">
                <span>Belum ada arsip pengalaman tersimpan. Tambahkan satu entri lewat formulir di atas.</span>
              </div>
            ) : (
              works.map((item) => (
                <div key={item.id} className="manager-item">
                  <div className="manager-item-head">
                    <div>
                      <strong>{item.title}</strong>
                      <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                        {item.organization} | {item.role} ({item.period})
                      </div>
                    </div>
                    <span className="work-category-label">{item.category}</span>
                  </div>
                  <div className="manager-item-actions">
                    <button
                      type="button"
                      className="btn btn-ghost"
                      onClick={() => startEditWork(item)}
                    >
                      Ubah
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger"
                      onClick={() => handleDeleteWork(item.id)}
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'profile' && (
          <form onSubmit={handleSaveProfile} className="form-stack">
            <div className="field-group">
              <label htmlFor="profile-photo" className="field-label">
                Foto Profil (JPG/PNG, maks 3 MB)
              </label>
              <input
                id="profile-photo"
                type="file"
                accept="image/*"
                className="field-input"
                onChange={handlePhotoFileChange}
              />
              {profileForm.photoDataUrl && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.5rem' }}>
                  <img
                    src={profileForm.photoDataUrl}
                    alt="Pratinjau foto profil"
                    style={{ width: '72px', height: '90px', objectFit: 'cover', border: '1px solid var(--border-strong)' }}
                  />
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => setProfileForm((p) => ({ ...p, photoDataUrl: null }))}
                  >
                    Hapus Foto
                  </button>
                </div>
              )}
            </div>

            <div className="field-group">
              <label htmlFor="profile-cv" className="field-label">
                Ganti Berkas CV (PDF, maks 5 MB)
              </label>
              <input
                id="profile-cv"
                type="file"
                accept="application/pdf"
                className="field-input"
                onChange={handleCvFileChange}
              />
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginTop: '0.4rem' }}>
                <a
                  href={profileForm.cvDataUrl || '/CV-Alya-Nasywa-Herlita.pdf'}
                  download="CV-Alya-Nasywa-Herlita.pdf"
                  className="btn btn-ghost"
                >
                  Unduh CV Aktif
                </a>
                {profileForm.cvDataUrl && profileForm.cvDataUrl.startsWith('data:') && (
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() =>
                      setProfileForm((p) => ({
                        ...p,
                        cvDataUrl: '/CV-Alya-Nasywa-Herlita.pdf'
                      }))
                    }
                  >
                    Kembalikan CV Awal
                  </button>
                )}
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="profile-name" className="field-label">
                Nama Lengkap
              </label>
              <input
                id="profile-name"
                className="field-input"
                value={profileForm.fullName}
                onChange={(e) => setProfileForm((p) => ({ ...p, fullName: e.target.value }))}
                required
              />
            </div>

            <div className="field-group">
              <label htmlFor="profile-status" className="field-label">
                Label Status
              </label>
              <input
                id="profile-status"
                className="field-input"
                value={profileForm.statusLabel}
                onChange={(e) => setProfileForm((p) => ({ ...p, statusLabel: e.target.value }))}
                required
              />
            </div>

            <div className="field-group">
              <label htmlFor="profile-headline" className="field-label">
                Ringkasan Fokus Utama
              </label>
              <input
                id="profile-headline"
                className="field-input"
                value={profileForm.headline}
                onChange={(e) => setProfileForm((p) => ({ ...p, headline: e.target.value }))}
                required
              />
            </div>

            <div className="field-group">
              <label htmlFor="profile-summary" className="field-label">
                Narasi Profil Diri
              </label>
              <textarea
                id="profile-summary"
                className="field-textarea"
                value={profileForm.summary}
                onChange={(e) => setProfileForm((p) => ({ ...p, summary: e.target.value }))}
                required
              />
            </div>

            <div className="form-row-2">
              <div className="field-group">
                <label htmlFor="profile-phone" className="field-label">
                  Telepon
                </label>
                <input
                  id="profile-phone"
                  className="field-input"
                  value={profileForm.phone}
                  onChange={(e) => setProfileForm((p) => ({ ...p, phone: e.target.value }))}
                  required
                />
              </div>
              <div className="field-group">
                <label htmlFor="profile-email" className="field-label">
                  Email
                </label>
                <input
                  id="profile-email"
                  type="email"
                  className="field-input"
                  value={profileForm.email}
                  onChange={(e) => setProfileForm((p) => ({ ...p, email: e.target.value }))}
                  required
                />
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="profile-location" className="field-label">
                Domisili
              </label>
              <input
                id="profile-location"
                className="field-input"
                value={profileForm.location}
                onChange={(e) => setProfileForm((p) => ({ ...p, location: e.target.value }))}
                required
              />
            </div>

            {profileStatus && (
              <div
                className={`status-box ${profileStatus.type === 'success' ? 'is-success' : 'is-error'}`}
                role={profileStatus.type === 'error' ? 'alert' : 'status'}
              >
                <span>{profileStatus.text}</span>
              </div>
            )}

            <div>
              <button type="submit" className="btn btn-primary" disabled={profileBusy}>
                {profileBusy ? 'Menyimpan Profil...' : 'Simpan Profil'}
              </button>
            </div>
          </form>
        )}

        {activeTab === 'messages' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 className="ledger-title" style={{ margin: 0 }}>
                Kotak Masuk Kontak
              </h3>
              <button type="button" className="btn btn-ghost" onClick={loadInbox}>
                Muat Ulang
              </button>
            </div>

            {messagesLoading && (
              <div className="status-box" role="status">
                <span>Memuat pesan masuk...</span>
              </div>
            )}

            {!messagesLoading && messagesError && (
              <div className="status-box is-error" role="alert">
                <span>Gagal memuat pesan: {messagesError}</span>
                <button type="button" className="btn btn-secondary" onClick={loadInbox}>
                  Coba Lagi
                </button>
              </div>
            )}

            {!messagesLoading && !messagesError && messages.length === 0 && (
              <div className="status-box">
                <span>
                  Belum ada pesan masuk. Pengunjung dapat mengirim pesan melalui formulir di bagian Kontak.
                </span>
              </div>
            )}

            {!messagesLoading &&
              !messagesError &&
              messages.map((msg) => (
                <div key={msg.id} className="manager-item">
                  <div className="manager-item-head">
                    <div>
                      <strong>{msg.subject}</strong>
                      <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                        Dari: {msg.senderName} ({msg.senderEmail})
                      </div>
                    </div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {new Date(msg.createdAt).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                  <p style={{ margin: '0.5rem 0 0', fontSize: '0.94rem' }}>{msg.message}</p>
                  <div className="manager-item-actions">
                    <a
                      href={`mailto:${msg.senderEmail}?subject=${encodeURIComponent(`Balasan: ${msg.subject}`)}`}
                      className="btn btn-ghost"
                    >
                      Balas via Email
                    </a>
                    <button
                      type="button"
                      className="btn btn-danger"
                      onClick={() => handleDeleteMessage(msg.id)}
                    >
                      Hapus Pesan
                    </button>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}
