import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import cors from 'cors';
import express from 'express';
import { readMessages, readPortfolio, writeMessages, writePortfolio } from './store.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 4000;

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

const ALLOWED_CATEGORIES = new Set(['Administrasi', 'Operasional', 'Pemasaran', 'Kreatif']);

function cleanText(value, maxLength = 2000) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'porto-alya-api', timestamp: new Date().toISOString() });
});

app.get('/api/portfolio', async (_req, res, next) => {
  try {
    const data = await readPortfolio();
    res.json(data);
  } catch (err) {
    next(err);
  }
});

app.put('/api/profile', async (req, res, next) => {
  try {
    const data = await readPortfolio();
    const body = req.body ?? {};
    const nextProfile = { ...data.profile };

    if (typeof body.fullName === 'string' && body.fullName.trim()) {
      nextProfile.fullName = cleanText(body.fullName, 120);
    }
    if (typeof body.headline === 'string' && body.headline.trim()) {
      nextProfile.headline = cleanText(body.headline, 180);
    }
    if (typeof body.statusLabel === 'string' && body.statusLabel.trim()) {
      nextProfile.statusLabel = cleanText(body.statusLabel, 80);
    }
    if (typeof body.summary === 'string' && body.summary.trim()) {
      nextProfile.summary = cleanText(body.summary, 2000);
    }
    if (typeof body.phone === 'string' && body.phone.trim()) {
      nextProfile.phone = cleanText(body.phone, 40);
    }
    if (typeof body.email === 'string' && body.email.trim()) {
      nextProfile.email = cleanText(body.email, 120);
    }
    if (typeof body.location === 'string' && body.location.trim()) {
      nextProfile.location = cleanText(body.location, 120);
    }
    if (body.photoDataUrl === null) {
      nextProfile.photoDataUrl = null;
    } else if (
      typeof body.photoDataUrl === 'string' &&
      (body.photoDataUrl.startsWith('data:image/') || body.photoDataUrl.startsWith('/'))
    ) {
      nextProfile.photoDataUrl = body.photoDataUrl;
    }
    if (body.cvDataUrl === null) {
      nextProfile.cvDataUrl = '/CV-Alya-Nasywa-Herlita.pdf';
    } else if (
      typeof body.cvDataUrl === 'string' &&
      (body.cvDataUrl.startsWith('data:application/pdf') || body.cvDataUrl.startsWith('/'))
    ) {
      nextProfile.cvDataUrl = body.cvDataUrl;
    }

    const updated = { ...data, profile: nextProfile };
    await writePortfolio(updated);
    res.json(updated.profile);
  } catch (err) {
    next(err);
  }
});

app.post('/api/works', async (req, res, next) => {
  try {
    const body = req.body ?? {};
    const title = cleanText(body.title, 160);
    const organization = cleanText(body.organization, 140);
    const role = cleanText(body.role, 100);
    const period = cleanText(body.period, 80);
    const category = ALLOWED_CATEGORIES.has(body.category) ? body.category : 'Administrasi';
    const summary = cleanText(body.summary, 1500);

    if (!title || !organization || !role || !period || !summary) {
      return res.status(400).json({
        error: 'Judul, organisasi, peran, periode, dan ringkasan wajib diisi.'
      });
    }

    const responsibilities = Array.isArray(body.responsibilities)
      ? body.responsibilities.map((item) => cleanText(item, 300)).filter(Boolean)
      : [];
    const tools = Array.isArray(body.tools)
      ? body.tools.map((item) => cleanText(item, 80)).filter(Boolean)
      : [];

    const newWork = {
      id: `work-${crypto.randomUUID().slice(0, 8)}`,
      title,
      organization,
      role,
      period,
      category,
      summary,
      responsibilities,
      tools
    };

    const data = await readPortfolio();
    data.works = [newWork, ...data.works];
    await writePortfolio(data);

    res.status(201).json(newWork);
  } catch (err) {
    next(err);
  }
});

app.put('/api/works/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const body = req.body ?? {};
    const data = await readPortfolio();
    const index = data.works.findIndex((item) => item.id === id);

    if (index === -1) {
      return res.status(404).json({ error: 'Entri pengalaman atau karya tidak ditemukan.' });
    }

    const existing = data.works[index];
    const title = cleanText(body.title, 160) || existing.title;
    const organization = cleanText(body.organization, 140) || existing.organization;
    const role = cleanText(body.role, 100) || existing.role;
    const period = cleanText(body.period, 80) || existing.period;
    const category = ALLOWED_CATEGORIES.has(body.category) ? body.category : existing.category;
    const summary = cleanText(body.summary, 1500) || existing.summary;

    const updatedWork = {
      ...existing,
      title,
      organization,
      role,
      period,
      category,
      summary,
      responsibilities: Array.isArray(body.responsibilities)
        ? body.responsibilities.map((item) => cleanText(item, 300)).filter(Boolean)
        : existing.responsibilities,
      tools: Array.isArray(body.tools)
        ? body.tools.map((item) => cleanText(item, 80)).filter(Boolean)
        : existing.tools
    };

    data.works[index] = updatedWork;
    await writePortfolio(data);
    res.json(updatedWork);
  } catch (err) {
    next(err);
  }
});

app.delete('/api/works/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const data = await readPortfolio();
    const nextWorks = data.works.filter((item) => item.id !== id);
    if (nextWorks.length === data.works.length) {
      return res.status(404).json({ error: 'Entri pengalaman atau karya tidak ditemukan.' });
    }
    data.works = nextWorks;
    await writePortfolio(data);
    res.json({ deleted: id });
  } catch (err) {
    next(err);
  }
});

app.get('/api/messages', async (_req, res, next) => {
  try {
    const messages = await readMessages();
    res.json(messages);
  } catch (err) {
    next(err);
  }
});

app.post('/api/messages', async (req, res, next) => {
  try {
    const body = req.body ?? {};
    const senderName = cleanText(body.senderName, 120);
    const senderEmail = cleanText(body.senderEmail, 140);
    const subject = cleanText(body.subject, 160);
    const message = cleanText(body.message, 2500);

    if (!senderName || !senderEmail || !message) {
      return res.status(400).json({
        error: 'Nama pengirim, alamat email, dan isi pesan wajib diisi.'
      });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(senderEmail)) {
      return res.status(400).json({ error: 'Format alamat email tidak valid.' });
    }

    const entry = {
      id: `msg-${crypto.randomUUID().slice(0, 8)}`,
      senderName,
      senderEmail,
      subject: subject || 'Pesan dari Portofolio',
      message,
      createdAt: new Date().toISOString()
    };

    const messages = await readMessages();
    messages.unshift(entry);
    await writeMessages(messages);

    res.status(201).json(entry);
  } catch (err) {
    next(err);
  }
});

app.delete('/api/messages/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const messages = await readMessages();
    const filtered = messages.filter((item) => item.id !== id);
    if (filtered.length === messages.length) {
      return res.status(404).json({ error: 'Pesan tidak ditemukan.' });
    }
    await writeMessages(filtered);
    res.json({ deleted: id });
  } catch (err) {
    next(err);
  }
});

app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'Endpoint API tidak ditemukan.' });
});

if (!process.env.VERCEL) {
  const clientDistPath = path.join(__dirname, '..', '..', 'client', 'dist');
  if (fs.existsSync(clientDistPath)) {
    app.use(express.static(clientDistPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(clientDistPath, 'index.html'));
    });
  }
}

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Terjadi kesalahan pada server.' });
});

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Porto Alya API running on http://localhost:${PORT}`);
  });
}

export default app;
