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
    htmlTitle: 'GravityLocal AI IDE v1.4.1 â€” Ãœcretsiz Yerel Ollama Kod EditÃ¶rÃ¼',
    navFeatures: 'Ã–zellikler',
    navCompare: 'Ã–ncesi / SonrasÄ±',
    navAccount: 'Hesap',
    navDownload: 'Ä°ndir (.exe)',
    eyebrow: 'v1.4.1 Â· TÃ¼rkÃ§e / English Dil DesteÄŸi',
    heroTitlePre: 'Ollama ile yerelde Ã§alÄ±ÅŸan ',
    heroTitleGrad: 'otonom AI IDE',
    heroSub:
      'API limitleri ve bulut zorunluluÄŸu olmadan, doÄŸrudan kendi bilgisayarÄ±nda kod okuyan, Aurora arayÃ¼zÃ¼, canlÄ± Konsolâ€™u ve TR / EN desteÄŸiyle Ã¶ne Ã§Ä±kan Python / PyQt6 geliÅŸtirme ortamÄ±.',
    heroDownload: 'Windows iÃ§in Ä°ndir',
    heroCompare: 'Ã–ncesi / SonrasÄ± (%50 / %50) â†—',
    metaNote:
      'Windows 10 / 11 Â· TÃ¼rkÃ§e & Ä°ngilizce Â· Repo sÃ¼rÃ¼m kontrolÃ¼ ve bakÄ±m araÃ§larÄ± gÃ¶mÃ¼lÃ¼',
    metrics: [
      { val: '%100', lbl: 'Yerel & Gizli' },
      { val: 'v1.4.1', lbl: 'TR / EN DesteÄŸi' },
      { val: '68.8 MB', lbl: 'Tek Dosya Setup' },
      { val: '0 TL', lbl: 'API Limiti Yok' },
    ],
    featuresKicker: 'Yetenekler',
    featuresTitle: 'v1.4.1 TÃ¼rkÃ§e & Ä°ngilizce desteÄŸiyle yenilendi',
    featuresDesc:
      'IDE, kurulum sihirbazÄ± ve web sitesi tek tÄ±kla TÃ¼rkÃ§e veya Ä°ngilizce arasÄ±nda geÃ§iÅŸ yapar; kodun ve dosyalarÄ±n makinenin dÄ±ÅŸÄ±na Ã§Ä±kmaz.',
    features: [
      {
        span2: true,
        tag: 'YENÄ° Â· v1.4.1 TR / EN',
        iconKey: 'terminal',
        title: 'Ã‡ift Dilli ArayÃ¼z & CanlÄ± Model Konsolu',
        text: 'Tek tÄ±kla TR / EN geÃ§iÅŸiyle tÃ¼m IDE araÃ§ Ã§ubuklarÄ±, hesap penceresi, kurulum uygulamasÄ± ve Model Konsolu seÃ§tiÄŸin dilde Ã§alÄ±ÅŸÄ±r. Tercihin kaydedilir ve bir sonraki aÃ§Ä±lÄ±ÅŸta hatÄ±rlanÄ±r.',
      },
      {
        iconKey: 'bot',
        title: 'Otonom ajan dÃ¶ngÃ¼sÃ¼',
        text: 'DosyalarÄ± listeler, okur, plan Ã§Ä±karÄ±r, dÃ¼zenler ve terminalde Ã§alÄ±ÅŸtÄ±rÄ±p sonucu doÄŸrudan kontrol eder.',
      },
      {
        iconKey: 'brain',
        title: 'CanlÄ± dÃ¼ÅŸÃ¼nce adÄ±mlarÄ±',
        text: 'AjanÄ±n attÄ±ÄŸÄ± her adÄ±mÄ± zaman damgalÄ± ve aÃ§Ä±lÄ±r-kapanÄ±r kartta gÃ¶sterir; reasoning modellerini destekler.',
      },
      {
        iconKey: 'layers',
        title: 'Ã‡ift katmanlÄ± araÃ§ Ã§aÄŸÄ±rma',
        text: 'Ollama tools API yanÄ±nda Ã§Ä±plak JSON araÃ§ Ã§aÄŸrÄ±larÄ±nÄ± ve kod bloklarÄ±nÄ± yakalayÄ±p otomatik Diff aÃ§ar.',
      },
      {
        iconKey: 'shield',
        title: '3 izin modu & Unified Diff',
        text: 'Sor, Otomatik DÃ¼zenle veya Tam Otonom. DeÄŸiÅŸiklikleri uygulamadan Ã¶nce kÄ±rmÄ±zÄ±-yeÅŸil diff olarak onayla.',
      },
      {
        iconKey: 'zap',
        title: 'SatÄ±r iÃ§i AI (Ctrl+I) & Ctrl+P',
        text: 'EditÃ¶rde seÃ§tiÄŸin koda sohbete geÃ§meden aÃ§Ä±klama, dÃ¼zeltme veya refactor uygula; komut paletiyle uÃ§.',
      },
      {
        span2: true,
        tag: 'AKILLI KURULUM',
        iconKey: 'sparkles',
        title: 'AÃ§Ä±lÄ±ÅŸta Repo SÃ¼rÃ¼m KontrolÃ¼ & Otomatik GÃ¼ncelleme',
        text: 'Kurulum uygulamasÄ± aÃ§Ä±lmadan Ã¶nce GitHub reposundaki version.json dosyasÄ±nÄ± kontrol eder; elindeki setup eskiyse yeni sÃ¼rÃ¼mÃ¼ doÄŸrudan uygulama iÃ§inde indirip baÅŸlatÄ±r. Ollamaâ€™yÄ± kurar, gravitylocal-coder modelini uyarlar, onarma ve kaldÄ±rma araÃ§larÄ±nÄ± gÃ¶mÃ¼lÃ¼ sunar.',
      },
    ],
    compareKicker: 'Ã–ncesi / SonrasÄ±',
    compareTitle: 'Eski ve yeni siteyi eksiksiz karÅŸÄ±laÅŸtÄ±r',
    compareDesc:
      'AyrÄ± karÅŸÄ±laÅŸtÄ±rma sayfasÄ±nda sol %50â€™de klasik v1.0.0 sitesinin tamamÄ±, saÄŸ %50â€™de gÃ¼ncel Aurora sitesinin tamamÄ± baÄŸÄ±msÄ±z olarak aÃ§Ä±lÄ±r.',
    compareOpenBtn: '%50 / %50 KarÅŸÄ±laÅŸtÄ±rma SayfasÄ±nÄ± AÃ§ â†—',
    compareOldBtn: 'Sadece Eski Siteyi AÃ§ (v1.0.0)',
    dlKicker: 'Tek Paket',
    dlTitle: 'GravityLocal v1.4.1â€™Ä± indir',
    dlDesc:
      'Yeni kurulum dosyasÄ± aÃ§Ä±lmadan Ã¶nce repodaki en son sÃ¼rÃ¼mÃ¼ kontrol eder; eskiyse doÄŸrudan GHUC Ã¼zerinden indirip kurulumu baÅŸlatÄ±r.',
    setupContents: [
      { name: 'GravityLocal.exe', note: 'TR / EN destekli, Aurora temalÄ± tek dosya IDE' },
      { name: 'Repo SÃ¼rÃ¼m KontrolÃ¼', note: 'Setup aÃ§Ä±lmadan Ã¶nce yeni sÃ¼rÃ¼mÃ¼ otomatik denetler' },
      { name: 'gravitylocal-coder (Modelfile)', note: 'AraÃ§ Ã§aÄŸÄ±rmaya optimize Ã¶zel Ollama modeli' },
      { name: 'model_modla.py', note: 'Kendi temel modelini modlamak iÃ§in CLI aracÄ±' },
      { name: 'Kur / Onar / GÃ¼ncelle / KaldÄ±r', note: 'AynÄ± .exe iÃ§inde gÃ¶mÃ¼lÃ¼ bakÄ±m ve sÃ¼rÃ¼m algÄ±lama' },
      { name: 'Windows Uygulamalar KaydÄ±', note: 'Ayarlar Ã¼zerinden doÄŸrudan onarÄ±m ve kaldÄ±rma' },
    ],
    dlBadgeGreen: 'TR / EN DesteÄŸi',
    dlRightText:
      'Eski kurulumu veya eski setup sÃ¼rÃ¼mÃ¼nÃ¼ otomatik algÄ±lar; Windows Ayarlar Ã¼zerinden doÄŸrudan onarabilir veya kaldÄ±rabilirsin.',
    dlBtn: 'Ä°ndir',
    footerLeft: 'GravityLocal AI IDE Â· v1.4.1 (TÃ¼rkÃ§e / English)',
    footerRight: 'Python & PyQt6 Â· Ollama ile tamamen yerel Ã§alÄ±ÅŸÄ±r',
    modal: {
      title: 'GravityLocal HesabÄ±',
      subtitleGuest: 'Sohbetlerini bulutta sakla ve istediÄŸin yerden kurtar',
      close: 'Kapat',
      signin: 'GiriÅŸ Yap',
      signup: 'Hesap OluÅŸtur',
      email: 'E-posta',
      emailPlaceholder: 'ornek@posta.com',
      password: 'Åifre',
      passwordPlaceholder: 'En az 6 karakter',
      waiting: 'Bekleniyor...',
      refresh: 'â†» Yenile',
      signout: 'Ã‡Ä±kÄ±ÅŸ Yap',
      backToList: 'â† Listeye DÃ¶n',
      roleUser: 'Sen',
      roleAgent: 'Ajan',
      empty: 'HenÃ¼z yedeklenmiÅŸ sohbet yok. IDE iÃ§inde giriÅŸ yaptÄ±ÄŸÄ±nda sohbetlerin otomatik buraya dÃ¼ÅŸer.',
      messagesWord: 'mesaj',
      delete: 'Sil',
      loadingChats: 'Sohbetler yÃ¼kleniyor...',
      foundChats: (n) => `${n} bulut sohbeti bulundu.`,
      loadError: 'Sohbetler yÃ¼klenemedi.',
      emptyCreds: 'E-posta ve ÅŸifre boÅŸ olamaz.',
      working: 'Ä°ÅŸlem yapÄ±lÄ±yor...',
      confirmEmail: 'Hesap oluÅŸturuldu! E-posta kutundaki doÄŸrulama linkine tÄ±klayÄ±p giriÅŸ yapabilirsin.',
      welcome: (e) => `HoÅŸ geldin: ${e}`,
      signedIn: (e) => `GiriÅŸ yapÄ±ldÄ±: ${e}`,
      actionFailed: 'Ä°ÅŸlem baÅŸarÄ±sÄ±z.',
      signedOut: 'Ã‡Ä±kÄ±ÅŸ yapÄ±ldÄ±.',
      deleteError: 'Silinemedi.',
    },
  },
  en: {
    htmlTitle: 'GravityLocal AI IDE v1.4.1 â€” Free Local Ollama Code Editor',
    navFeatures: 'Features',
    navCompare: 'Before / After',
    navAccount: 'Account',
    navDownload: 'Download (.exe)',
    eyebrow: 'v1.4.1 Â· Turkish / English Support',
    heroTitlePre: 'Autonomous AI IDE powered locally by ',
    heroTitleGrad: 'Ollama',
    heroSub:
      'A Python / PyQt6 development environment that reads and edits code right on your PC â€” no API limits, no forced cloud, now with Aurora UI, live Console, and one-click TR / EN switching.',
    heroDownload: 'Download for Windows',
    heroCompare: 'Before / After (50 / 50) â†—',
    metaNote:
      'Windows 10 / 11 Â· Turkish & English Â· Built-in repo version checker & maintenance tools',
    metrics: [
      { val: '100%', lbl: 'Local & Private' },
      { val: 'v1.4.1', lbl: 'TR / EN Support' },
      { val: '68.8 MB', lbl: 'Single-File Setup' },
      { val: '$0', lbl: 'No API Limits' },
    ],
    featuresKicker: 'Capabilities',
    featuresTitle: 'Refreshed in v1.4.1 with Turkish & English',
    featuresDesc:
      'The IDE, setup wizard, and website switch cleanly between Turkish and English in one click â€” while your code and files stay on your machine.',
    features: [
      {
        span2: true,
        tag: 'NEW Â· v1.4.1 TR / EN',
        iconKey: 'terminal',
        title: 'Bilingual Interface & Live Model Console',
        text: 'Toggle TR / EN once to localize the IDE toolbar, account dialog, setup wizard, and Model Console. Your choice is saved locally and remembered on launch.',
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
        text: 'Before launching, the installer checks version.json on GitHub and downloads newer releases directly inside the app. It also installs Ollama, builds gravitylocal-coder, and bundles repair & uninstall tools.',
      },
    ],
    compareKicker: 'Before / After',
    compareTitle: 'Compare the classic and new site side by side',
    compareDesc:
      'A dedicated comparison page renders the full classic v1.0.0 site on the left 50% and the current Aurora site on the right 50%.',
    compareOpenBtn: 'Open 50 / 50 Comparison â†—',
    compareOldBtn: 'Open Classic Site Only (v1.0.0)',
    dlKicker: 'Single Package',
    dlTitle: 'Download GravityLocal v1.4.1',
    dlDesc:
      'The installer checks the latest version from GitHub before launch and downloads updates directly over GHUC.',
    setupContents: [
      { name: 'GravityLocal.exe', note: 'TR / EN bilingual, Aurora-themed single-file IDE' },
      { name: 'Repo Version Check', note: 'Automatically checks for newer releases on launch' },
      { name: 'gravitylocal-coder (Modelfile)', note: 'Custom Ollama model tuned for tool calling' },
      { name: 'model_modla.py', note: 'CLI helper to customize your own base model' },
      { name: 'Install / Repair / Update / Uninstall', note: 'All-in-one maintenance built into the .exe' },
      { name: 'Windows Apps Registration', note: 'Repair or uninstall straight from Windows Settings' },
    ],
    dlBadgeGreen: 'TR / EN Ready',
    dlRightText:
      'Automatically detects existing installs or older setups; repair or uninstall directly from Windows Settings.',
    dlBtn: 'Download',
    footerLeft: 'GravityLocal AI IDE Â· v1.4.1 (Turkish / English)',
    footerRight: 'Python & PyQt6 Â· Runs fully locally with Ollama',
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
      refresh: 'â†» Refresh',
      signout: 'Sign Out',
      backToList: 'â† Back to List',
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
