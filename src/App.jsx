const V110_URL = './GravityLocal_Setup_v1.1.0.exe'
const V110_FILE = 'GravityLocal_Setup_v1.1.0.exe'
const V110_SIZE = '68.2 MB'

const metrics = [
  { val: '%100', lbl: 'Yerel & Gizli' },
  { val: 'v1.1.0', lbl: 'Güncel Sürüm' },
  { val: '68.2 MB', lbl: 'Tek Dosya Setup' },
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
    tag: 'YENİ · v1.1.0',
    icon: icons.terminal,
    title: 'Canlı Model Konsolu',
    text: 'Eski araç günlüğü yerine tam donanımlı Konsol: modelin canlı yanıt token’larını, <think> düşünce akışını, araç çıktılarını ve hata mesajlarını filtreleyerek izle; aynı satırdan PowerShell komutu çalıştır.',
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
    tag: 'OTOMATİK',
    icon: icons.sparkles,
    title: 'Özel gravitylocal-coder modeli & Akıllı Kurulum',
    text: 'Çerçevesiz IDE temalı kurulum uygulaması Ollama’yı kurar, kodlama modelini indirir, araç çağırma ve Diff üretimine optimize edilmiş gravitylocal-coder modelini otomatik uyarlar. Eski sürümü algılayıp “Güncelleme var!” bildirimi verir; onarım ve kaldırma desteği gömülüdür.',
  },
]

const setupContents = [
  { name: 'GravityLocal.exe', note: 'Model Konsollu & Aurora temalı tek dosya IDE' },
  { name: 'gravitylocal-coder (Modelfile)', note: 'Araç çağırmaya optimize özel Ollama modeli' },
  { name: 'model_modla.py', note: 'Kendi temel modelini modlamak için CLI aracı' },
  { name: 'Kur / Onar / Güncelle / Kaldır', note: 'Aynı .exe içinde gömülü bakım ve sürüm algılama' },
  { name: 'Windows Uygulamalar Kaydı', note: 'Ayarlar üzerinden doğrudan onarım ve kaldırma' },
  { name: 'README.md & requirements.txt', note: 'Kullanım notları ve bağımlılık listesi' },
]

export default function App() {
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
            <span className="ver-pill mono">v1.1.0</span>
          </div>
          <nav className="nav-links">
            <a href="#ozellikler">Özellikler</a>
            <a href="./karsilastir.html">Öncesi / Sonrası</a>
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
              <span>v1.1.0 · Canlı Model Konsolu &amp; Otomatik Güncelleme</span>
            </div>
            <h1>
              Ollama ile yerelde çalışan <span className="grad-text">otonom AI IDE</span>
            </h1>
            <p className="hero-sub">
              API limitleri ve bulut zorunluluğu olmadan, doğrudan kendi bilgisayarında kod okuyan,
              düşünce adımlarını canlı Konsol’da akıtan ve unified diff ile düzenleme yapan Python /
              PyQt6 geliştirme ortamı.
            </p>
            <div className="hero-actions">
              <a className="btn-primary" href={V110_URL} download={V110_FILE}>
                {icons.download}
                <span>Windows için İndir ({V110_SIZE})</span>
              </a>
              <a className="btn-secondary" href="./karsilastir.html">
                Öncesi / Sonrası (%50 / %50) ↗
              </a>
            </div>
            <p className="meta-note">
              Windows 10 / 11 · Tek dosya otomatik kurulum · Onarma &amp; kaldırma gömülü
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
              <h2 className="section-title">Yerel geliştirme için tasarlandı</h2>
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
                  %50’de yeni v1.1.0 Aurora sitesinin tamamı bağımsız olarak açılır.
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
              <h2 className="section-title">GravityLocal v1.1.0’ı indir</h2>
              <p className="section-desc">
                Çift tıkla, gerisini IDE temalı otomatik kurulum halletsin: Ollama, kodlama modeli,
                gravitylocal-coder uyarlaması ve kısayollar tek pakette.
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
                  <span className="dl-chip mono">v1.1.0</span>
                  <span className="dl-chip green">Windows 10/11</span>
                  <span className="dl-chip mono">{V110_SIZE}</span>
                </div>
                <h3 className="mono">{V110_FILE}</h3>
                <p>
                  Önceki sürüm kuruluysa otomatik olarak algılar ve tek tıkla günceller. İstersen
                  Windows Ayarlar üzerinden doğrudan onarabilir veya kaldırabilirsin.
                </p>
                <a className="btn-primary" href={V110_URL} download={V110_FILE}>
                  {icons.download}
                  <span>İndir · {V110_SIZE}</span>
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
            <span>GravityLocal AI IDE · v1.1.0</span>
          </span>
          <span>Python &amp; PyQt6 · Ollama ile tamamen yerel çalışır</span>
        </div>
      </footer>
    </div>
  )
}
