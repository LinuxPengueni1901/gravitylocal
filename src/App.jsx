import { useEffect, useState } from 'react'
import AccountModal from './AccountModal'
import { getSession } from './supabase'
import { COPY, detectInitialLang, saveLang } from './i18n'

const V140_FILE = 'GravityLocal_Setup_v1.4.1.exe'
const V140_SIZE = '68.8 MB'
const V140_URL = [
  'https:',
  '',
  'raw.githubusercontent.com',
  'LinuxPengueni1901',
  'gravitylocal',
  'main',
  'public',
  V140_FILE,
].join('/')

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

export default function App() {
  const [lang, setLang] = useState(() => detectInitialLang())
  const [accountOpen, setAccountOpen] = useState(false)
  const [session, setSession] = useState(() => getSession())

  const t = COPY[lang] || COPY.tr

  useEffect(() => {
    saveLang(lang)
    document.documentElement.lang = lang
    document.title = t.htmlTitle
  }, [lang, t.htmlTitle])

  return (
    <div className="page-shell">
      <div className="ambient-bg" aria-hidden="true" />
      <div className="grid-overlay" aria-hidden="true" />

      <header className="nav">
        <div className="wrap nav-inner">
          <div className="brand">
            <span className="brand-icon-wrap">
              <img src="./gravitylocal.ico" alt="GravityLocal" />
            </span>
            <span>GravityLocal</span>
            <span className="ver-pill mono">v1.4.1</span>
          </div>
          <nav className="nav-links">
            <a href="#yenilikler">{t.navUpdates}</a>
            <a href="#ozellikler">{t.navFeatures}</a>
            <a href="./karsilastir.html">{t.navCompare}</a>
            <div className="lang-toggle" role="group" aria-label="Language">
              <button
                type="button"
                className={lang === 'tr' ? 'active' : ''}
                onClick={() => setLang('tr')}
              >
                TR
              </button>
              <button
                type="button"
                className={lang === 'en' ? 'active' : ''}
                onClick={() => setLang('en')}
              >
                EN
              </button>
            </div>
            <button
              type="button"
              className={`nav-account${session ? ' is-authed' : ''}`}
              onClick={() => setAccountOpen(true)}
            >
              {session ? `● ${(session.user?.email || t.navAccount).split('@')[0]}` : t.navAccount}
            </button>
            <a href="#indir" className="nav-dl">
              {t.navDownload}
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="wrap">
            <div className="eyebrow">
              <span className="pulse-dot" />
              <span>{t.eyebrow}</span>
            </div>
            <h1>
              {t.heroTitlePre}
              <span className="grad-text">{t.heroTitleGrad}</span>
            </h1>
            <p className="hero-sub">{t.heroSub}</p>
            <div className="hero-actions">
              <a className="btn-primary" href={V140_URL} download={V140_FILE}>
                {icons.download}
                <span>
                  {t.heroDownload} ({V140_SIZE})
                </span>
              </a>
              <a className="btn-secondary" href="./karsilastir.html">
                {t.heroCompare}
              </a>
            </div>
            <p className="meta-note">{t.metaNote}</p>

            <div className="metrics" aria-label="Metrics">
              {t.metrics.map((m) => (
                <div className="metric-item" key={m.lbl}>
                  <span className="metric-val mono">{m.val}</span>
                  <span className="metric-lbl">{m.lbl}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="yenilikler" className="section">
          <div className="wrap">
            <div className="section-head">
              <span className="section-kicker">{t.updatesKicker}</span>
              <h2 className="section-title">{t.updatesTitle}</h2>
              <p className="section-desc">{t.updatesDesc}</p>
            </div>
            <div className="bento updates-grid">
              {t.updates.map((u) => (
                <article className="card update-card" key={u.title}>
                  <span className="card-tag mono">{u.tag}</span>
                  <div className="card-icon">{icons[u.iconKey]}</div>
                  <h3>{u.title}</h3>
                  <ul className="update-list">
                    {u.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="ozellikler" className="section">
          <div className="wrap">
            <div className="section-head">
              <span className="section-kicker">{t.featuresKicker}</span>
              <h2 className="section-title">{t.featuresTitle}</h2>
              <p className="section-desc">{t.featuresDesc}</p>
            </div>
            <div className="bento">
              {t.features.map((f) => (
                <article className={`card${f.span2 ? ' span-2' : ''}`} key={f.title}>
                  {f.tag && <span className="card-tag mono">{f.tag}</span>}
                  <div className="card-icon">{icons[f.iconKey]}</div>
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
                <span className="section-kicker">{t.compareKicker}</span>
                <h2 className="section-title" style={{ marginTop: 8 }}>
                  {t.compareTitle}
                </h2>
                <p className="section-desc" style={{ marginBottom: 0 }}>
                  {t.compareDesc}
                </p>
              </div>
              <div className="dl-right" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <a className="btn-primary" href="./karsilastir.html">
                  {t.compareOpenBtn}
                </a>
                <a className="btn-secondary" href="./eski.html" target="_blank" rel="noreferrer">
                  {t.compareOldBtn}
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="indir" className="section">
          <div className="wrap">
            <div className="section-head">
              <span className="section-kicker">{t.dlKicker}</span>
              <h2 className="section-title">{t.dlTitle}</h2>
              <p className="section-desc">{t.dlDesc}</p>
            </div>
            <div className="dl-panel">
              <ul className="file-list">
                {t.setupContents.map((item) => (
                  <li key={item.name}>
                    <code className="mono">{item.name}</code>
                    <span>{item.note}</span>
                  </li>
                ))}
              </ul>
              <div className="dl-right">
                <div className="dl-badge-row">
                  <span className="dl-chip mono">v1.4.1</span>
                  <span className="dl-chip green">{t.dlBadgeGreen}</span>
                  <span className="dl-chip mono">{V140_SIZE}</span>
                </div>
                <h3 className="mono">{V140_FILE}</h3>
                <p>{t.dlRightText}</p>
                <a className="btn-primary" href={V140_URL} download={V140_FILE}>
                  {icons.download}
                  <span>
                    {t.dlBtn} · {V140_SIZE}
                  </span>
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
            <span>{t.footerLeft}</span>
          </span>
          <span>{t.footerRight}</span>
        </div>
      </footer>

      <AccountModal
        open={accountOpen}
        lang={lang}
        onClose={() => setAccountOpen(false)}
        onAuthChange={(s) => setSession(s)}
      />
    </div>
  )
}
