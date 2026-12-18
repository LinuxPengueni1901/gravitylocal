const ZIP_URL = './GravityLocal-v1.0.0.zip'
const ZIP_SIZE = '35.5 MB'

const features = [
  {
    title: 'Otonom ajan döngüsü',
    text: 'Dosyaları listeler, okur, plan çıkarır, düzenler ve istersen terminalde çalıştırıp sonucu kontrol eder.',
  },
  {
    title: 'Çift katmanlı araç çağırma',
    text: 'Araç desteği olan modellerde Ollama tools API kullanır, küçük modellerde JSON geri dönüşüyle devam eder.',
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
    title: 'Proje kuralları ve notlar',
    text: '.gravityrules dosyasını doğrudan arayüzden düzenleyebilirsin. Öğrenilen notlar .gravity/knowledge.md içinde tutulur.',
  },
  {
    title: 'Entegre PowerShell terminali',
    text: 'Aktif dosyayı F5 ile tek tuşla çalıştırırsın. /plan, /fix, /test, /explain ve /refactor komutları hazır gelir.',
  },
]

const zipFiles = [
  { name: 'GravityLocal.exe', note: 'Tek dosya Windows uygulaması' },
  { name: 'ollama_kur.bat', note: 'Ollama ve model kurucu' },
  { name: 'baslat.bat', note: 'Python/.venv hazırlayıp açan başlatıcı' },
  { name: 'requirements.txt', note: 'PyQt6>=6.5.0, requests>=2.31.0' },
  { name: 'README.md', note: 'Kısa kullanım notları' },
]

const shortcuts = [
  { key: 'Ctrl+S', desc: 'Dosyayı kaydet' },
  { key: 'Ctrl+F', desc: 'Dosyada ara' },
  { key: 'Ctrl+I', desc: 'Satır içi düzenleme' },
  { key: 'Ctrl+Enter', desc: 'Mesajı gönder' },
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
              İndir (.zip)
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
              planlayan ve diff üzerinden düzenleme öneren Python / PyQt6 geliştirme ortamı.
            </p>
            <div className="hero-actions">
              <a className="btn-primary" href={ZIP_URL} download="GravityLocal-v1.0.0.zip">
                Paketi İndir (.zip · {ZIP_SIZE})
              </a>
              <a className="btn-secondary" href="#kurulum">
                Nasıl kurulur?
              </a>
            </div>
            <p className="meta-note">
              Windows · GravityLocal.exe, ollama_kur.bat ve baslat.bat tek pakette
            </p>

            <div className="mockup-wrap" aria-label="GravityLocal arayüz önizlemesi">
              <div className="mockup-bar">
                <div className="dots">
                  <i />
                  <i />
                  <i />
                </div>
                <span className="mono">GravityLocal IDE — qwen2.5-coder:7b</span>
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
              Tek arşiv içinde çalıştırılabilir uygulama, Ollama kurucusu ve başlatıcı birlikte
              geliyor.
            </p>
            <div className="dl-panel">
              <ul className="file-list">
                {zipFiles.map((item) => (
                  <li key={item.name}>
                    <code className="mono">{item.name}</code>
                    <span>{item.note}</span>
                  </li>
                ))}
              </ul>
              <div className="dl-right">
                <h3>GravityLocal-v1.0.0.zip</h3>
                <p>
                  Klasöre çıkardıktan sonra Ollama yoksa önce <code>ollama_kur.bat</code> dosyasını
                  çalıştırıp model indirebilirsin. Sonrasında <code>GravityLocal.exe</code> veya{' '}
                  <code>baslat.bat</code> ile açılıyor.
                </p>
                <a className="btn-primary" href={ZIP_URL} download="GravityLocal-v1.0.0.zip">
                  GravityLocal-v1.0.0.zip İndir ({ZIP_SIZE})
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
                <h3>Ollama ve model</h3>
                <p>
                  <code>ollama_kur.bat</code> ile Ollama’yı kurup donanımına göre bir model seç.
                </p>
                <pre className="code-box">ollama pull qwen2.5-coder:7b</pre>
              </div>
              <div className="card">
                <span className="step-num">2. Adım</span>
                <h3>Başlat</h3>
                <p>
                  <code>baslat.bat</code> Python ve <code>.venv</code> ortamını hazırlayıp IDE’yi
                  açar. İstersen doğrudan <code>GravityLocal.exe</code> de kullanabilirsin.
                </p>
                <pre className="code-box">pip install -r requirements.txt</pre>
              </div>
              <div className="card">
                <span className="step-num">3. Adım</span>
                <h3>Model boyutları</h3>
                <p>
                  <code>3b</code> hafif (~2 GB), <code>7b</code> dengeli ve önerilen (~4.7 GB),{' '}
                  <code>14b</code> ise yüksek RAM/GPU (~9 GB) için uygundur.
                </p>
                <pre className="code-box">python main.py</pre>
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
