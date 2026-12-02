import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SEED_DIR = path.join(__dirname, '..', 'data');
const DATA_DIR = process.env.VERCEL ? path.join(os.tmpdir(), 'porto-alya-data') : SEED_DIR;
const PORTFOLIO_FILE = path.join(DATA_DIR, 'portfolio.json');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');

const DEFAULT_PORTFOLIO = {
  profile: {
    fullName: 'Alya Nasywa Herlita',
    headline: 'S1 Manajemen, Administrasi, Operasional & Pemasaran Digital',
    statusLabel: 'Lulusan S1 Manajemen',
    summary:
      'Merupakan lulusan S1 Manajemen yang memiliki pribadi bertanggung jawab, disiplin, teliti, serta memiliki semangat tinggi untuk terus belajar dan mengembangkan diri. Memiliki kemampuan dalam bidang administrasi, pengelolaan dokumen, dan pengolahan data. Mampu bekerja secara individu maupun dalam tim, memiliki kemampuan komunikasi yang baik, serta mudah beradaptasi dengan lingkungan baru. Berkomitmen untuk memberikan kontribusi positif dan terus mengembangkan keterampilan profesional di dunia kerja.',
    phone: '+62-857-7818-3944',
    email: 'alyaherlita24@gmail.com',
    location: 'Kota Depok, Jawa Barat',
    photoDataUrl: '/alya-profile.jpg',
    cvDataUrl: '/CV-Alya-Nasywa-Herlita.pdf',
    education: [
      {
        id: 'edu-ubsi',
        institution: 'Universitas Bina Sarana Informatika',
        program: 'Fakultas Ekonomi dan Bisnis, Manajemen S1',
        period: '2022 - sekarang'
      },
      {
        id: 'edu-malahayati',
        institution: 'Malahayati Islamic School',
        program: 'Ilmu Pengetahuan Sosial',
        period: '2019 - 2022'
      }
    ],
    skills: {
      technical: [
        'Microsoft Office (Word, Excel, PowerPoint)',
        'Editor (Canva, Photoshop)',
        'Meta Ads',
        'Google Ads'
      ],
      nonTechnical: [
        'Pengembangan Kreatif Konsep',
        'Kolaborasi Tim',
        'Manajemen Waktu',
        'Pemecahan Masalah'
      ]
    }
  },
  works: [
    {
      id: 'work-bnn-2025',
      title: 'Pengelolaan Administrasi Kepegawaian & Pengarsipan',
      organization: 'Badan Narkotika Nasional RI',
      role: 'Magang',
      period: 'Juli - Oktober 2025',
      category: 'Administrasi',
      summary:
        'Berkontribusi dalam pengelolaan administrasi kepegawaian, khususnya terkait proses rekrutmen, verifikasi, dan pengarsipan dokumen pegawai di lingkungan BNN.',
      responsibilities: [
        'Membantu proses administrasi rekrutmen kepegawaian.',
        'Melakukan verifikasi kelengkapan dokumen pegawai.',
        'Menata dan mengelola pengarsipan dokumen kepegawaian secara terstruktur.'
      ],
      tools: ['Microsoft Office (Word, Excel)', 'Pengelolaan Dokumen']
    },
    {
      id: 'work-wingschit-2023',
      title: 'Pengelolaan Operasional, Keuangan & Layanan Pelanggan',
      organization: 'Wingschit',
      role: 'Asisten Operasional',
      period: 'Juli 2023 - Juli 2024',
      category: 'Operasional',
      summary:
        'Membantu mengelola operasional usaha milik orang tua, serta berkontribusi dalam pengembangan strategi, pengelolaan keuangan, dan pelayanan pelanggan.',
      responsibilities: [
        'Mengkoordinasikan aktivitas operasional harian usaha.',
        'Ikut menyusun pengembangan strategi dan pencatatan pengelolaan keuangan.',
        'Menjaga kualitas pelayanan pelanggan secara langsung.'
      ],
      tools: ['Pengelolaan Keuangan', 'Pelayanan Pelanggan', 'Microsoft Excel']
    },
    {
      id: 'work-chickpop-2023',
      title: 'Inisiatif Produk & Pemasaran Chickpop',
      organization: 'Event Entrepreneurship Kampus (Chickpop)',
      role: 'Entrepreneur',
      period: 'Oktober - November 2023',
      category: 'Pemasaran',
      summary:
        'Berperan sebagai entrepreneur dalam event entrepreneurship di kampus. Bertanggung jawab dalam pengelolaan produk, pemasaran, serta penjualan selama event berlangsung.',
      responsibilities: [
        'Mengelola kesiapan dan penyajian produk Chickpop selama event.',
        'Menjalankan strategi pemasaran untuk menarik pengunjung kampus.',
        'Menangani transaksi dan target penjualan selama acara berlangsung.'
      ],
      tools: ['Pengembangan Kreatif Konsep', 'Canva', 'Pemasaran Langsung']
    },
    {
      id: 'work-banisa-2023',
      title: 'Transaksi Kasir & Pelaporan Penjualan Harian',
      organization: 'Toko Tembakau Banisa Pratama',
      role: 'Kasir',
      period: 'Februari - Maret 2023',
      category: 'Operasional',
      summary:
        'Bertanggung jawab atas transaksi pembayaran, pelayanan, pencatatan keuangan kasir, dan laporan harian penjualan.',
      responsibilities: [
        'Melayani transaksi pembayaran pelanggan dengan akurat.',
        'Mencatat arus kas harian pada meja kasir.',
        'Menyusun laporan harian penjualan secara tertib.'
      ],
      tools: ['Pencatatan Keuangan Kasir', 'Laporan Harian Penjualan']
    }
  ]
};

async function seedFile(targetFile, seedName, fallbackValue) {
  try {
    await fs.access(targetFile);
  } catch {
    let initialContent = JSON.stringify(fallbackValue, null, 2);
    if (DATA_DIR !== SEED_DIR) {
      try {
        initialContent = await fs.readFile(path.join(SEED_DIR, seedName), 'utf8');
      } catch {
        // Use fallbackValue when seed file is absent
      }
    }
    await fs.writeFile(targetFile, initialContent, 'utf8');
  }
}

async function ensureDataFiles() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await seedFile(PORTFOLIO_FILE, 'portfolio.json', DEFAULT_PORTFOLIO);
  await seedFile(MESSAGES_FILE, 'messages.json', []);
}

export async function readPortfolio() {
  await ensureDataFiles();
  const raw = await fs.readFile(PORTFOLIO_FILE, 'utf8');
  return JSON.parse(raw);
}

export async function writePortfolio(data) {
  await ensureDataFiles();
  await fs.writeFile(PORTFOLIO_FILE, JSON.stringify(data, null, 2), 'utf8');
  return data;
}

export async function readMessages() {
  await ensureDataFiles();
  const raw = await fs.readFile(MESSAGES_FILE, 'utf8');
  return JSON.parse(raw);
}

export async function writeMessages(messages) {
  await ensureDataFiles();
  await fs.writeFile(MESSAGES_FILE, JSON.stringify(messages, null, 2), 'utf8');
  return messages;
}
