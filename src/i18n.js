const STORAGE_KEY = 'gravitylocal_lang'

export function detectInitialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'tr' || saved === 'en') return saved
  } catch {
    // ignore storage errors
  }
  const nav = (typeof navigator !== 'undefined' ? navigator.language || '' : '').toLowerCase()
  return nav.startsWith('en') ? 'en' : 'tr'
}

export function saveLang(lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    // ignore storage errors
  }
}

export const COPY = {
  tr: {
    htmlTitle: 'GravityLocal AI IDE v1.4.1 — Ücretsiz Yerel Ollama Kod Editörü',
    navFeatures: 'Özellikler',
    navUpdates: 'v1.4.1 Yenilikleri',
    navCompare: 'Öncesi / Sonrası',
    navAccount: 'Hesap',
    navDownload: 'İndir (.exe)',
    eyebrow: 'v1.4.1 · Performans, Aurora UI & Tam TR / EN',
    heroTitlePre: 'Ollama ile yerelde çalışan ',
    heroTitleGrad: 'otonom AI IDE',
    heroSub:
      'API limitleri ve bulut zorunluluğu olmadan, doğrudan kendi bilgisayarında kod okuyan; v1.4.1 ile sıfır donma performans düzeltmeleri, siteye uyumlu Aurora arayüzü ve hem IDE hem kurulum sihirbazında tam TR / EN desteği sunan Python / PyQt6 geliştirme ortamı.',
    heroDownload: 'Windows için İndir',
    heroCompare: 'Öncesi / Sonrası (%50 / %50) ↗',
    metaNote:
      'Windows 10 / 11 · Türkçe & İngilizce (IDE + Setup + Site) · Repo sürüm kontrolü ve bakım araçları gömülü',
    metrics: [
      { val: '%100', lbl: 'Yerel & Gizli' },
      { val: 'v1.4.1', lbl: 'Hız & Tam TR / EN' },
      { val: '68.8 MB', lbl: 'Tek Dosya Setup' },
      { val: '0 TL', lbl: 'API Limiti Yok' },
    ],
    updatesKicker: 'Sürüm Notları · v1.4.1',
    updatesTitle: 'v1.4.1 ile gelen tüm güncellemeler',
    updatesDesc:
      'Kasma sorunları giderildi, IDE ve kurulum sihirbazının her köşesi TR / EN çevrildi, masaüstü arayüzü sitenin Aurora temasıyla eşitlendi.',
    updates: [
      {
        tag: 'PERFORMANS',
        iconKey: 'zap',
        title: 'Sıfır Donma & Arka Plan Ollama Kontrolü',
        points: [
          'Ollama model listeleme ve 20 sn sağlık kontrolü arka plan QThread işçisine taşındı — arayüz artık donmuyor.',
          'Optimize eventFilter ile gereksiz olaylar hızlıca atlanıyor, tam ekranda devre dışı kalıyor ve kenar imleci yalnızca değiştiğinde güncelleniyor.',
          'Dosya ağacında DontUseCustomDirectoryIcons, DontResolveSymlinks ve setUniformRowHeights(True) ile çok daha akıcı gezinti.',
        ],
      },
      {
        tag: 'TAM TR / EN · IDE',
        iconKey: 'terminal',
        title: 'IDE Genelinde %100 Çift Dil Desteği',
        points: [
          'Üst çubuktaki 🌐 TR / EN butonuyla tüm menüler (Dosya, Görünüm, Ajan), oturum paneli ve durum çubuğu anında değişiyor.',
          'Terminal, Unified Diff görüntüleyici, Komut Paleti (Ctrl+P), Canlı Model Konsolu ve düşünce adımları kartı tamamen çevrildi.',
          'Hesap penceresindeki 3 sekme (Sohbetler & Kurtar, Hesap, Supabase Ayarı) ve tüm bilgi mesajları Türkçe–İngilizce uyumlu.',
        ],
      },
      {
        tag: 'TAM TR / EN · SETUP',
        iconKey: 'sparkles',
        title: 'Kurulum Uygulaması da Tam TR / EN',
        points: [
          'GravityLocal_Setup_v1.4.1.exe içindeki Kur, Güncelle, Onar ve Kaldır modlarının tamamı üst çubuktaki TR / EN butonuyla çevriliyor.',
          '4 adım kartı, repo sürüm kontrolü, indirme ilerleme/hata mesajları ve günlük paneli seçtiğin dili anında uyguluyor.',
          'Dil tercihin ~/.gravitylocal/lang.json dosyasında saklanıyor ve hem IDE hem Setup tarafından ortak hatırlanıyor.',
        ],
      },
      {
        tag: 'AURORA ARAYÜZ',
        iconKey: 'layers',
        title: 'Siteye Uyumlu Obsidian Aurora Teması',
        points: [
          'Degrade başlık çubuğu, v1.4.1 rozeti ve hap şeklinde komut paleti tetikleyici ile web sitesiyle birebir görsel uyum.',
          '#6E8BFF → #38BDF8 degrade ana aksiyon butonları ve seçili ağaç/liste öğelerinde camgöbeği (cyan) sol vurgu.',
          'Gölge ve blur gecikmesi olmayan saf Qt stil sayfasıyla hem modern görünüm hem maksimum hız.',
        ],
      },
    ],
    featuresKicker: 'Yetenekler',
    featuresTitle: 'v1.4.1 Performans, Aurora UI & TR / EN ile yenilendi',
    featuresDesc:
      'IDE, kurulum sihirbazı ve web sitesi tek tıkla Türkçe veya İngilizce arasında geçiş yapar; kodun ve dosyaların makinenin dışına çıkmaz.',
    features: [
      {
        span2: true,
        tag: 'YENİ · v1.4.1 TR / EN',
        iconKey: 'terminal',
        title: 'Çift Dilli Arayüz & Canlı Model Konsolu',
        text: 'Tek tıkla TR / EN geçişiyle tüm IDE araç çubukları, hesap penceresi, kurulum uygulaması ve Model Konsolu seçtiğin dilde çalışır. Tercihin ~/.gravitylocal/lang.json içinde kaydedilir ve bir sonraki açılışta hatırlanır.',
      },
      {
        iconKey: 'bot',
        title: 'Otonom ajan döngüsü',
        text: 'Dosyaları listeler, okur, plan çıkarır, düzenler ve terminalde çalıştırıp sonucu doğrudan kontrol eder.',
      },
      {
        iconKey: 'brain',
        title: 'Canlı düşünce adımları',
        text: 'Ajanın attığı her adımı zaman damgalı ve açılır-kapanır kartta gösterir; reasoning modellerini destekler.',
      },
      {
        iconKey: 'layers',
        title: 'Çift katmanlı araç çağırma',
        text: 'Ollama tools API yanında çıplak JSON araç çağrılarını ve kod bloklarını yakalayıp otomatik Diff açar.',
      },
      {
        iconKey: 'shield',
        title: '3 izin modu & Unified Diff',
        text: 'Sor, Otomatik Düzenle veya Tam Otonom. Değişiklikleri uygulamadan önce kırmızı-yeşil diff olarak onayla.',
      },
      {
        iconKey: 'zap',
        title: 'Satır içi AI (Ctrl+I) & Ctrl+P',
        text: 'Editörde seçtiğin koda sohbete geçmeden açıklama, düzeltme veya refactor uygula; komut paletiyle uç.',
      },
      {
        span2: true,
        tag: 'AKILLI KURULUM',
        iconKey: 'sparkles',
        title: 'Açılışta Repo Sürüm Kontrolü & Otomatik Güncelleme',
        text: 'Kurulum uygulaması açılmadan önce GitHub reposundaki version.json dosyasını kontrol eder; elindeki setup eskiyse yeni sürümü doğrudan uygulama içinde indirip başlatır. Ollama’yı kurar, gravitylocal-coder modelini uyarlar, TR / EN destekli onarma ve kaldırma araçlarını gömülü sunar.',
      },
    ],
    compareKicker: 'Öncesi / Sonrası',
    compareTitle: 'Eski ve yeni siteyi eksiksiz karşılaştır',
    compareDesc:
      'Ayrı karşılaştırma sayfasında sol %50’de klasik v1.0.0 sitesinin tamamı, sağ %50’de güncel Aurora sitesinin tamamı bağımsız olarak açılır.',
    compareOpenBtn: '%50 / %50 Karşılaştırma Sayfasını Aç ↗',
    compareOldBtn: 'Sadece Eski Siteyi Aç (v1.0.0)',
    dlKicker: 'Tek Paket',
    dlTitle: 'GravityLocal v1.4.1’ı indir',
    dlDesc:
      'Yeni kurulum dosyası açılmadan önce repodaki en son sürümü kontrol eder; eskiyse doğrudan GHUC üzerinden indirip kurulumu başlatır.',
    setupContents: [
      { name: 'GravityLocal.exe', note: 'Hızlandırılmış, tam TR / EN, Aurora temalı tek dosya IDE' },
      { name: 'TR / EN Kurulum Sihirbazı', note: 'Kur / Güncelle / Onar / Kaldır adımlarının tamamı çift dilli' },
      { name: 'Repo Sürüm Kontrolü', note: 'Setup açılmadan önce yeni sürümü otomatik denetler' },
      { name: 'gravitylocal-coder (Modelfile)', note: 'Araç çağırmaya optimize özel Ollama modeli' },
      { name: 'model_modla.py', note: 'Kendi temel modelini modlamak için CLI aracı' },
      { name: 'Windows Uygulamalar Kaydı', note: 'Ayarlar üzerinden doğrudan onarım ve kaldırma' },
    ],
    dlBadgeGreen: 'Performans + TR / EN',
    dlRightText:
      'Eski kurulumu veya eski setup sürümünü otomatik algılar; Windows Ayarlar üzerinden doğrudan onarabilir veya kaldırabilirsin.',
    dlBtn: 'İndir',
    footerLeft: 'GravityLocal AI IDE · v1.4.1 (Performans, Aurora UI & TR / EN)',
    footerRight: 'Python & PyQt6 · Ollama ile tamamen yerel çalışır',
    modal: {
      title: 'GravityLocal Hesabı',
      subtitleGuest: 'Sohbetlerini bulutta sakla ve istediğin yerden kurtar',
      close: 'Kapat',
      signin: 'Giriş Yap',
      signup: 'Hesap Oluştur',
      email: 'E-posta',
      emailPlaceholder: 'ornek@posta.com',
      password: 'Şifre',
      passwordPlaceholder: 'En az 6 karakter',
      waiting: 'Bekleniyor...',
      refresh: '↻ Yenile',
      signout: 'Çıkış Yap',
      backToList: '← Listeye Dön',
      roleUser: 'Sen',
      roleAgent: 'Ajan',
      empty: 'Henüz yedeklenmiş sohbet yok. IDE içinde giriş yaptığında sohbetlerin otomatik buraya düşer.',
      messagesWord: 'mesaj',
      delete: 'Sil',
      loadingChats: 'Sohbetler yükleniyor...',
      foundChats: (n) => `${n} bulut sohbeti bulundu.`,
      loadError: 'Sohbetler yüklenemedi.',
      emptyCreds: 'E-posta ve şifre boş olamaz.',
      working: 'İşlem yapılıyor...',
      confirmEmail: 'Hesap oluşturuldu! E-posta kutundaki doğrulama linkine tıklayıp giriş yapabilirsin.',
      welcome: (e) => `Hoş geldin: ${e}`,
      signedIn: (e) => `Giriş yapıldı: ${e}`,
      actionFailed: 'İşlem başarısız.',
      signedOut: 'Çıkış yapıldı.',
      deleteError: 'Silinemedi.',
    },
  },
  en: {
    htmlTitle: 'GravityLocal AI IDE v1.4.1 — Free Local Ollama Code Editor',
    navFeatures: 'Features',
    navUpdates: "v1.4.1 What's New",
    navCompare: 'Before / After',
    navAccount: 'Account',
    navDownload: 'Download (.exe)',
    eyebrow: 'v1.4.1 · Performance, Aurora UI & Full TR / EN',
    heroTitlePre: 'Autonomous AI IDE powered locally by ',
    heroTitleGrad: 'Ollama',
    heroSub:
      'A Python / PyQt6 development environment that reads and edits code right on your PC — no API limits, no forced cloud. v1.4.1 brings zero-freeze performance fixes, the matching Aurora UI, and full TR / EN support across both the IDE and the setup wizard.',
    heroDownload: 'Download for Windows',
    heroCompare: 'Before / After (50 / 50) ↗',
    metaNote:
      'Windows 10 / 11 · Turkish & English (IDE + Setup + Site) · Built-in repo version checker & maintenance tools',
    metrics: [
      { val: '100%', lbl: 'Local & Private' },
      { val: 'v1.4.1', lbl: 'Speed & Full TR / EN' },
      { val: '68.8 MB', lbl: 'Single-File Setup' },
      { val: '$0', lbl: 'No API Limits' },
    ],
    updatesKicker: 'Release Notes · v1.4.1',
    updatesTitle: 'Everything new in v1.4.1',
    updatesDesc:
      'UI lag is gone, every corner of the IDE and setup wizard switches cleanly between TR and EN, and the desktop app now matches the website Aurora theme.',
    updates: [
      {
        tag: 'PERFORMANCE',
        iconKey: 'zap',
        title: 'Zero Freeze & Background Ollama Health Checks',
        points: [
          'Ollama model listing and 20s health checks moved to a background QThread worker — the UI stays responsive.',
          'Optimized eventFilter skips irrelevant events, turns off when maximized, and only updates the cursor when crossing a window edge.',
          'Faster file tree scrolling with DontUseCustomDirectoryIcons, DontResolveSymlinks, and setUniformRowHeights(True).',
        ],
      },
      {
        tag: 'FULL TR / EN · IDE',
        iconKey: 'terminal',
        title: '100% Bilingual Interface Across the IDE',
        points: [
          'One-click 🌐 TR / EN toggle instantly updates all menus (File, View, Agent), the sessions panel, and the status bar.',
          'Terminal, Unified Diff viewer, Command Palette (Ctrl+P), Live Model Console, and thinking trace card are fully translated.',
          'All 3 Account dialog tabs (Chats & Restore, Account, Supabase Setup) and status messages support Turkish and English.',
        ],
      },
      {
        tag: 'FULL TR / EN · SETUP',
        iconKey: 'sparkles',
        title: 'Bilingual Setup Wizard Too',
        points: [
          'All Install, Update, Repair, and Uninstall flows in GravityLocal_Setup_v1.4.1.exe switch live via the top-bar TR / EN button.',
          'All 4 step cards, repo version checks, download progress/error messages, and the log panel follow the selected language.',
          'Language choice is persisted in ~/.gravitylocal/lang.json and shared across both the IDE and Setup.',
        ],
      },
      {
        tag: 'AURORA UI',
        iconKey: 'layers',
        title: 'Website-Matched Obsidian Aurora Theme',
        points: [
          'Gradient title bar, v1.4.1 badge, and pill-shaped command palette trigger matching the web design.',
          '#6E8BFF → #38BDF8 gradient primary buttons with crisp cyan left accents on selected tree and list items.',
          'Pure Qt stylesheet with zero blur or shadow lag for modern visuals and maximum speed.',
        ],
      },
    ],
    featuresKicker: 'Capabilities',
    featuresTitle: 'Refreshed in v1.4.1 with Performance, Aurora UI & TR / EN',
    featuresDesc:
      'The IDE, setup wizard, and website switch cleanly between Turkish and English in one click — while your code and files stay on your machine.',
    features: [
      {
        span2: true,
        tag: 'NEW · v1.4.1 TR / EN',
        iconKey: 'terminal',
        title: 'Bilingual Interface & Live Model Console',
        text: 'Toggle TR / EN once to localize the IDE toolbar, account dialog, setup wizard, and Model Console. Your choice is saved in ~/.gravitylocal/lang.json and remembered on launch.',
      },
      {
        iconKey: 'bot',
        title: 'Autonomous agent loop',
        text: 'Lists files, reads code, drafts a plan, applies edits, runs commands in the terminal, and checks the output.',
      },
      {
        iconKey: 'brain',
        title: 'Live thinking trace',
        text: 'Shows every step in a timestamped, collapsible card with full support for reasoning models.',
      },
      {
        iconKey: 'layers',
        title: 'Dual-layer tool calling',
        text: 'Supports native Ollama tools API alongside raw JSON tool calls and code blocks with automatic Diff preview.',
      },
      {
        iconKey: 'shield',
        title: '3 permission modes & Unified Diff',
        text: 'Ask, Auto-Edit, or Full Turbo. Review every change in a red/green unified diff before applying.',
      },
      {
        iconKey: 'zap',
        title: 'Inline AI (Ctrl+I) & Ctrl+P',
        text: 'Explain, fix, or refactor selected code directly inside the editor without switching to chat.',
      },
      {
        span2: true,
        tag: 'SMART INSTALLER',
        iconKey: 'sparkles',
        title: 'Startup Repo Version Check & Auto-Update',
        text: 'Before launching, the installer checks version.json on GitHub and downloads newer releases directly inside the app. It also installs Ollama, builds gravitylocal-coder, and bundles bilingual repair & uninstall tools.',
      },
    ],
    compareKicker: 'Before / After',
    compareTitle: 'Compare the classic and new site side by side',
    compareDesc:
      'A dedicated comparison page renders the full classic v1.0.0 site on the left 50% and the current Aurora site on the right 50%.',
    compareOpenBtn: 'Open 50 / 50 Comparison ↗',
    compareOldBtn: 'Open Classic Site Only (v1.0.0)',
    dlKicker: 'Single Package',
    dlTitle: 'Download GravityLocal v1.4.1',
    dlDesc:
      'The installer checks the latest version from GitHub before launch and downloads updates directly over GHUC.',
    setupContents: [
      { name: 'GravityLocal.exe', note: 'Lag-free, full TR / EN, Aurora-themed single-file IDE' },
      { name: 'TR / EN Setup Wizard', note: 'Install / Update / Repair / Uninstall flows all bilingual' },
      { name: 'Repo Version Check', note: 'Automatically checks for newer releases on launch' },
      { name: 'gravitylocal-coder (Modelfile)', note: 'Custom Ollama model tuned for tool calling' },
      { name: 'model_modla.py', note: 'CLI helper to customize your own base model' },
      { name: 'Windows Apps Registration', note: 'Repair or uninstall straight from Windows Settings' },
    ],
    dlBadgeGreen: 'Performance + TR / EN',
    dlRightText:
      'Automatically detects existing installs or older setups; repair or uninstall directly from Windows Settings.',
    dlBtn: 'Download',
    footerLeft: 'GravityLocal AI IDE · v1.4.1 (Performance, Aurora UI & TR / EN)',
    footerRight: 'Python & PyQt6 · Runs fully locally with Ollama',
    modal: {
      title: 'GravityLocal Account',
      subtitleGuest: 'Back up your chats to the cloud and restore them anywhere',
      close: 'Close',
      signin: 'Sign In',
      signup: 'Create Account',
      email: 'Email',
      emailPlaceholder: 'you@example.com',
      password: 'Password',
      passwordPlaceholder: 'At least 6 characters',
      waiting: 'Please wait...',
      refresh: '↻ Refresh',
      signout: 'Sign Out',
      backToList: '← Back to List',
      roleUser: 'You',
      roleAgent: 'Agent',
      empty: 'No backed-up chats yet. Sign in inside the IDE and your chats will sync here automatically.',
      messagesWord: 'messages',
      delete: 'Delete',
      loadingChats: 'Loading chats...',
      foundChats: (n) => `${n} cloud chat${n === 1 ? '' : 's'} found.`,
      loadError: 'Could not load chats.',
      emptyCreds: 'Email and password are required.',
      working: 'Working...',
      confirmEmail: 'Account created! Verify your email via the link we sent, then sign in.',
      welcome: (e) => `Welcome: ${e}`,
      signedIn: (e) => `Signed in: ${e}`,
      actionFailed: 'Action failed.',
      signedOut: 'Signed out.',
      deleteError: 'Could not delete.',
    },
  },
}
