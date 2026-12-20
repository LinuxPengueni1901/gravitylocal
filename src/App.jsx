import { useState } from 'react'
import AccountModal from './AccountModal'
import { getSession } from './supabase'

const V120_FILE = 'GravityLocal_Setup_v1.3.0.exe'
const V120_SIZE = '68.8 MB'
const V120_URL = [
  'https:',
  '',
  'raw.githubusercontent.com',
  'LinuxPengueni1901',
  'gravitylocal',
  'main',
  'public',
  V120_FILE,
].join('/')

const metrics = [
  { val: '%100', lbl: 'Yerel & Gizli' },
  { val: 'v1.3.0', lbl: 'Hesap & Bulut' },
  { val: '68.8 MB', lbl: 'Tek Dosya Setup' },
  { val: '0 TL', lbl: 'API Limiti Yok' },
]

const icons = {
  terminal: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" y1="19" x2="20" y2="19" />
    </svg>
  ),
  bot: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="10" rx="2" />
      <circle cx="12" cy="5" r="2" />
      <path d="M12 7v4" />
      <line x1="8" y1="16" x2="8.01" y2="16" />
      <line x1="16" y1="16" x2="16.01" y2="16" />
    </svg>
  ),
  brain: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a4 4 0 0 0-4 4v1a3 3 0 0 0-3 3 3 3 0 0 0 1 2.2A3 3 0 0 0 5 14.5a3 3 0 0 0 3 3v.5a4 4 0 0 0 4 4" />
      <path d="M12 2a4 4 0 0 1 4 4v1a3 3 0 0 1 3 3 3 3 0 0 1-1 2.2 3 3 0 0 1 1 2.3 3 3 0 0 1-3 3v.5a4 4 0 0 1-4 4" />
    </svg>
  ),
  layers: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  ),
  shield: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  ),
  zap: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
  sparkles: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
    </svg>
  ),
  download: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  ),
}

const features = [
  {
    span2: true,
    tag: 'YENİ · v1.3.0 HESAP & BULUT',
    icon: icons.terminal,
    title: 'Aurora Tema & Canlı Model Konsolu',
    text: 'IDE, web sitesi ve kurulum uygulaması aynı Aurora & Electric Indigo tasarım dilinde buluştu. Canlı Model Konsolu ile <think> düşünce akışını, yanıt token’larını ve araç çıktılarını filtreleyerek izle; aynı satırdan PowerShell komutu çalıştır.',
  },
  {
    icon: icons.bot,
    title: 'Otonom ajan döngüsü',
    text: 'Dosyaları listeler, okur, plan çıkarır, düzenler ve terminalde çalıştırıp sonucu doğrudan kontrol eder.',
  },
  {
    icon: icons.brain,
    title: 'Canlı düşünce adımları',
    text: 'Ajanın attığı her adımı zaman damgalı ve açılır-kapanır kartta gösterir; reasoning modellerini destekler.',
  },
  {
    icon: icons.layers,
    title: 'Çift katmanlı araç çağırma',
    text: 'Ollama tools API yanında çıplak JSON araç çağrılarını ve kod bloklarını yakalayıp otomatik Diff açar.',
  },
  {
    icon: icons.shield,
    title: '3 izin modu & Unified Diff',
    text: 'Sor, Otomatik Düzenle veya Tam Otonom. Değişiklikleri uygulamadan önce kırmızı-yeşil diff olarak onayla.',
  },
  {
    icon: icons.zap,
    title: 'Satır içi AI (Ctrl+I) & Ctrl+P',
    text: 'Editörde seçtiğin koda sohbete geçmeden açıklama, düzeltme veya refactor uygula; komut paletiyle uç.',
  },
  {
    span2: true,
    tag: 'AKILLI KURULUM',
    icon: icons.sparkles,
    title: 'Açılışta Repo Sürüm Kontrolü & Otomatik Güncelleme',
    text: 'Kurulum uygulaması açılmadan önce GitHub reposundaki version.json dosyasını kontrol eder; elindeki setup eskiyse yeni sürümü indirmeyi teklif eder. Ayrıca Ollama’yı kurar, gravitylocal-coder modelini uyarlar, onarma ve kaldırma araçlarını gömülü sunar.',
  },
]

const setupContents = [
  { name: 'GravityLocal.exe', note: 'Aurora temalı & Model Konsollu tek dosya IDE' },
  { name: 'Repo Sürüm Kontrolü', note: 'Setup açılmadan önce yeni sürümü otomatik denetler' },
  { name: 'gravitylocal-coder (Modelfile)', note: 'Araç çağırmaya optimize özel Ollama modeli' },
  { name: 'model_modla.py', note: 'Kendi temel modelini modlamak için CLI aracı' },
  { name: 'Kur / Onar / Güncelle / Kaldır', note: 'Aynı .exe içinde gömülü bakım ve sürüm algılama' },
  { name: 'Windows Uygulamalar Kaydı', note: 'Ayarlar üzerinden doğrudan onarım ve kaldırma' },
]

export default function App() {
  const [accountOpen, setAccountOpen] = useState(false)
  const [session, setSession] = useState(() => getSession())

  return (
    <div className="page-shell">
      <div className="ambient-bg" aria-hidden="true" />
      <div className="grid-overlay" aria-hidden="true" />

      <header className="nav">
        <div className="wrap nav-inner">
          <div className="brand">
            <span className="brand-icon-wrap">
              <img src="./gravitylocal.ico" alt="GravityLocal simgesi" />
            </span>
            <span>GravityLocal</span>
            <span className="ver-pill mono">v1.3.0</span>
          </div>
          <nav className="nav-links">
            <a href="#ozellikler">Özellikler</a>
            <a href="./karsilastir.html">Öncesi / Sonrası</a>
            <button
              type="button"
              className={`nav-account${session ? ' is-authed' : ''}`}
              onClick={() => setAccountOpen(true)}
            >
              {session ? `● ${(session.user?.email || 'Hesap').split('@')[0]}` : 'Hesap'}
            </button>
            <a href="#indir" className="nav-dl">
              İndir (.exe)
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="wrap">
            <div className="eyebrow">
              <span className="pulse-dot" />
              <span>v1.3.0 · Hesap &amp; Bulut Sohbetler (Supabase)</span>
            </div>
            <h1>
              Ollama ile yerelde çalışan <span className="grad-text">otonom AI IDE</span>
            </h1>
            <p className="hero-sub">
              API limitleri ve bulut zorunluluğu olmadan, doğrudan kendi bilgisayarında kod okuyan,
              Aurora arayüzü ve canlı Konsol’uyla öne çıkan Python / PyQt6 geliştirme ortamı.
            </p>
            <div className="hero-actions">
              <a className="btn-primary" href={V120_URL} download={V120_FILE}>
                {icons.download}
                <span>Windows için İndir ({V120_SIZE})</span>
              </a>
              <a className="btn-secondary" href="./karsilastir.html">
                Öncesi / Sonrası (%50 / %50) ↗
              </a>
            </div>
            <p className="meta-note">
              Windows 10 / 11 · UX Güncellemesi · Repo sürüm kontrolü ve bakım araçları gömülü
            </p>

            <div className="metrics" aria-label="Öne çıkan değerler">
              {metrics.map((m) => (
                <div className="metric-item" key={m.lbl}>
                  <span className="metric-val mono">{m.val}</span>
                  <span className="metric-lbl">{m.lbl}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="ozellikler" className="section">
          <div className="wrap">
            <div className="section-head">
              <span className="section-kicker">Yetenekler</span>
              <h2 className="section-title">v1.3.0 Hesap &amp; Bulut Sohbetler ile yenilendi</h2>
              <p className="section-desc">
                Tüm iletişim bilgisayarındaki Ollama servisi üzerinden geçer; kodun, dosyaların ve
                düşünce izin makinenin dışına çıkmaz.
              </p>
            </div>
            <div className="bento">
              {features.map((f) => (
                <article className={`card${f.span2 ? ' span-2' : ''}`} key={f.title}>
                  {f.tag && <span className="card-tag mono">{f.tag}</span>}
                  <div className="card-icon">{f.icon}</div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="farklar" className="section">
          <div className="wrap">
            <div className="dl-panel">
              <div>
                <span className="section-kicker">Öncesi / Sonrası</span>
                <h2 className="section-title" style={{ marginTop: 8 }}>
                  Eski ve yeni siteyi eksiksiz karşılaştır
                </h2>
                <p className="section-desc" style={{ marginBottom: 0 }}>
                  Ayrı karşılaştırma sayfasında sol %50’de klasik v1.0.0 sitesinin tamamı, sağ
                  %50’de güncel Aurora sitesinin tamamı bağımsız olarak açılır.
                </p>
              </div>
              <div className="dl-right" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <a className="btn-primary" href="./karsilastir.html">
                  %50 / %50 Karşılaştırma Sayfasını Aç ↗
                </a>
                <a className="btn-secondary" href="./eski.html" target="_blank" rel="noreferrer">
                  Sadece Eski Siteyi Aç (v1.0.0)
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="indir" className="section">
          <div className="wrap">
            <div className="section-head">
              <span className="section-kicker">Tek Paket</span>
              <h2 className="section-title">GravityLocal v1.3.0’ı indir</h2>
              <p className="section-desc">
                UX Güncellemesi ile gelen yeni kurulum dosyası açılmadan önce repodaki en son sürümü
                kontrol eder; eskiyse indirmeyi teklif eder.
              </p>
            </div>
            <div className="dl-panel">
              <ul className="file-list">
                {setupContents.map((item) => (
                  <li key={item.name}>
                    <code className="mono">{item.name}</code>
                    <span>{item.note}</span>
                  </li>
                ))}
              </ul>
              <div className="dl-right">
                <div className="dl-badge-row">
                  <span className="dl-chip mono">v1.3.0</span>
                  <span className="dl-chip green">Hesap &amp; Bulut</span>
                  <span className="dl-chip mono">{V120_SIZE}</span>
                </div>
                <h3 className="mono">{V120_FILE}</h3>
                <p>
                  Eski kurulumu veya eski setup sürümünü otomatik algılar; Windows Ayarlar üzerinden
                  doğrudan onarabilir veya kaldırabilirsin.
                </p>
                <a className="btn-primary" href={V120_URL} download={V120_FILE}>
                  {icons.download}
                  <span>İndir · {V120_SIZE}</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <span className="footer-brand">
            <img src="./gravitylocal.ico" alt="" width="16" height="16" style={{ borderRadius: 4 }} />
            <span>GravityLocal AI IDE · v1.3.0 (Hesap &amp; Bulut Sohbetler)</span>
          </span>
          <span>Python &amp; PyQt6 · Ollama ile tamamen yerel çalışır</span>
        </div>
      </footer>

      <AccountModal
        open={accountOpen}
        onClose={() => setAccountOpen(false)}
        onAuthChange={(s) => setSession(s)}
      />
    </div>
  )
}
