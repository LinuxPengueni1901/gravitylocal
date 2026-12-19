const SETUP_URL = './GravityLocal_Setup_v1.0.0.exe'
const SETUP_FILE = 'GravityLocal_Setup_v1.0.0.exe'
const SETUP_SIZE = '68.1 MB'

const features = [
  {
    title: 'Otonom ajan döngüsü',
    text: 'Dosyaları listeler, okur, plan çıkarır, düzenler ve istersen terminalde çalıştırıp sonucu kontrol eder.',
  },
  {
    title: 'Canlı düşünce adımları',
    text: 'Ajan çalışırken yaptığı her adımı zaman damgalı ve açılır-kapanır kartta gösterir; reasoning modellerini (<think>) destekler.',
  },
  {
    title: 'Çift katmanlı araç çağırma',
    text: 'Ollama tools API yanında çıplak JSON araç çağrılarını ve kod bloklarını otomatik yakalayıp Diff açar.',
  },
  {
    title: '3 izin modu',
    text: 'Sor, Otomatik Düzenle veya Tam Otonom. Değişiklikleri kabul etmeden önce kırmızı-yeşil diff olarak görürsün.',
  },
  {
    title: 'Satır içi AI (Ctrl+I)',
    text: 'Editörde seçtiğin kod bloğuna açıklama, düzeltme ya da refactor uygulamak için sohbete geçmen gerekmez.',
  },
  {
    title: 'Özel gravitylocal-coder modeli',
    text: 'Kurulum sihirbazı, Ollama’daki mevcut kodlama modelini temel alıp araç çağırma ve Diff üretimine optimize edilmiş gravitylocal-coder modelini otomatik oluşturur.',
  },
  {
    title: 'Tek tıkla Windows Setup',
    text: 'Artık .bat dosyalarıyla uğraşmak yok. Karanlık temalı kurulum sihirbazı kısayolları, isteğe bağlı Ollama kurulumunu ve model modlamayı halleder.',
  },
]

const setupContents = [
  { name: 'GravityLocal.exe', note: 'Tek dosya Windows AI IDE uygulaması' },
  { name: 'gravitylocal-coder (Modelfile)', note: 'Kurulumda otomatik oluşturulan özel Ollama modeli' },
  { name: 'model_modla.py', note: 'Kendi temel modelini modlamak için CLI aracı' },
  { name: 'Masaüstü & Başlat Kısayolu', note: 'Kurulum sihirbazı tarafından oluşturulur' },
  { name: 'Ollama Kurulum Seçeneği', note: 'Yoksa tek tikle winget üzerinden kurar' },
  { name: 'README.md & requirements.txt', note: 'Kullanım notları ve bağımlılık listesi' },
]

const shortcuts = [
  { key: 'Ctrl+P', desc: 'Komut paleti' },
  { key: 'Ctrl+S', desc: 'Dosyayı kaydet' },
  { key: 'Ctrl+F', desc: 'Dosyada ara' },
  { key: 'Ctrl+I', desc: 'Satır içi AI' },
  { key: 'Enter', desc: 'Mesajı gönder' },
  { key: 'F5', desc: 'Dosyayı çalıştır' },
]

export default function App() {
  return (
    <>
      <header className="nav">
        <div className="wrap nav-inner">
          <div className="brand">
            <img src="./gravitylocal.ico" alt="GravityLocal simgesi" />
            <span>GravityLocal</span>
            <span className="ver-pill mono">v1.0.0</span>
          </div>
          <nav className="nav-links">
            <a href="#ozellikler">Özellikler</a>
            <a href="#kurulum">Kurulum</a>
            <a href="#indir" className="nav-dl">
              İndir (.exe)
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="wrap">
            <h1>
              Ollama ile yerelde çalışan <span>AI IDE</span>
            </h1>
            <p className="hero-sub">
              API limitleri ve bulut zorunluluğu olmadan, doğrudan kendi bilgisayarında kod okuyan,
              düşünce adımlarını canlı gösteren ve diff üzerinden düzenleme öneren Python / PyQt6
              geliştirme ortamı.
            </p>
            <div className="hero-actions">
              <a className="btn-primary" href={SETUP_URL} download={SETUP_FILE}>
                Windows Setup İndir (.exe · {SETUP_SIZE})
              </a>
              <a className="btn-secondary" href="#kurulum">
                Nasıl kurulur?
              </a>
            </div>
            <p className="meta-note">
              Windows 10/11 · Tek dosya kurulum sihirbazı — .bat betiği gerekmez
            </p>

            <div className="mockup-wrap" aria-label="GravityLocal arayüz önizlemesi">
              <div className="mockup-bar">
                <div className="dots">
                  <i />
                  <i />
                  <i />
                </div>
                <span className="mono">GravityLocal IDE — gravitylocal-coder</span>
                <span>Yerel · Ollama</span>
              </div>
              <div className="mockup-grid">
                <div className="editor-pane mono">
                  <div className="tab-row">
                    <span>app.py</span>
                    <span>Unified Diff</span>
                  </div>
                  <div className="diff-line ctx">  def fetch_items(url):</div>
                  <div className="diff-line del">-     return requests.get(url).json()</div>
                  <div className="diff-line add">+     res = requests.get(url, timeout=10)</div>
                  <div className="diff-line add">+     res.raise_for_status()</div>
                  <div className="diff-line add">+     return res.json()</div>
                  <div className="diff-line ctx"> </div>
                  <div className="diff-line ctx">  if __name__ == "__main__":</div>
                  <div className="diff-line ctx">      print(fetch_items(API_URL))</div>
                </div>
                <div className="agent-pane">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div className="msg user">
                      <span className="msg-label">Sen</span>
                      /fix timeout ve HTTP durum kontrolü ekle
                    </div>
                    <div className="msg">
                      <span className="msg-label">Ajan</span>
                      app.py için timeout=10 ve raise_for_status() ekleyen diff hazır. Onaylarsan
                      uygulayacağım.
                    </div>
                  </div>
                  <div className="mode-row">
                    <span className="mode-chip active">Sor (Ask)</span>
                    <span className="mode-chip">Otomatik Düzenle</span>
                    <span className="mode-chip">Turbo</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="ozellikler" className="section">
          <div className="wrap">
            <h2 className="section-title">İçinde neler var?</h2>
            <p className="section-desc">
              Google Antigravity IDE akışlarından esinlenerek hazırlandı, tüm iletişim yerel Ollama
              servisi üzerinden geçer.
            </p>
            <div className="grid-3">
              {features.map((f) => (
                <article className="card" key={f.title}>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="indir" className="section">
          <div className="wrap">
            <h2 className="section-title">İndir</h2>
            <p className="section-desc">
              Tek kurulum dosyası ile masaüstü kısayolu, Başlat menüsü girişi ve isteğe bağlı
              Ollama kurulumu birlikte gelir.
            </p>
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
                <h3>{SETUP_FILE}</h3>
                <p>
                  İndirdikten sonra çift tıkla, kurulum klasörünü seç ve başlat. Python kurmana ya da{' '}
                  <code>.bat</code> betiği çalıştırmana gerek kalmaz; her şey tek pakettedir.
                </p>
                <a className="btn-primary" href={SETUP_URL} download={SETUP_FILE}>
                  Windows Setup İndir ({SETUP_SIZE})
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="kurulum" className="section">
          <div className="wrap">
            <h2 className="section-title">Hızlı kurulum</h2>
            <p className="section-desc">
              İlk kurulumda sadece bir kodlama modeli indirmen gerekiyor, sonrası tamamen çevrimdışı
              çalışıyor.
            </p>
            <div className="steps">
              <div className="card">
                <span className="step-num">1. Adım</span>
                <h3>Setup’ı çalıştır</h3>
                <p>
                  <code>{SETUP_FILE}</code> dosyasını aç. İstersen Ollama kurulumunu ve{' '}
                  <code>gravitylocal-coder</code> özel model oluşturma kutusunu işaretli bırak.
                </p>
                <pre className="code-box">{SETUP_FILE}</pre>
              </div>
              <div className="card">
                <span className="step-num">2. Adım</span>
                <h3>Modeli hazırla</h3>
                <p>
                  Bilgisayarında önceden model yoksa bir temel model indirip kurulum klasöründe{' '}
                  <code>model_modla.py</code> çalıştır:
                </p>
                <pre className="code-box">ollama pull qwen2.5-coder:7b{'\n'}python model_modla.py</pre>
              </div>
              <div className="card">
                <span className="step-num">3. Adım</span>
                <h3>IDE’yi aç ve kodla</h3>
                <p>
                  Masaüstü kısayolundan <code>GravityLocal AI IDE</code>’yi başlat ve model
                  olarak <code>gravitylocal-coder</code> seç. <code>3b</code> hafif (~2 GB),{' '}
                  <code>7b</code> dengeli (~4.7 GB).
                </p>
                <pre className="code-box">Ctrl+P · Komut Paleti</pre>
              </div>
            </div>

            <div className="shortcuts" aria-label="Klavye kısayolları">
              {shortcuts.map((s) => (
                <div className="sc-item" key={s.key}>
                  <kbd className="mono">{s.key}</kbd>
                  <span>{s.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <span>GravityLocal v1.0.0 — Python &amp; PyQt6 ile yerel AI IDE</span>
          <span>Ollama ile tamamen yerel çalışır</span>
        </div>
      </footer>
    </>
  )
}
