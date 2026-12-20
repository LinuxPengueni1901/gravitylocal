import { useEffect, useState } from 'react'
import { deleteChat, getSession, listChats, signIn, signOut, signUp } from './supabase'

export default function AccountModal({ open, onClose, onAuthChange }) {
  const [session, setSession] = useState(() => getSession())
  const [mode, setMode] = useState('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState({ text: '', kind: '' })
  const [chats, setChats] = useState([])
  const [activeChat, setActiveChat] = useState(null)

  useEffect(() => {
    if (!open) return
    const cur = getSession()
    setSession(cur)
    if (cur) {
      loadChats()
    }
  }, [open])

  async function loadChats() {
    setBusy(true)
    setMsg({ text: 'Sohbetler yükleniyor...', kind: '' })
    try {
      const rows = await listChats()
      setChats(rows)
      setMsg({ text: `${rows.length} bulut sohbeti bulundu.`, kind: 'ok' })
    } catch (err) {
      setMsg({ text: err.message || 'Sohbetler yüklenemedi.', kind: 'err' })
    } finally {
      setBusy(false)
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!email.trim() || !password) {
      setMsg({ text: 'E-posta ve şifre boş olamaz.', kind: 'err' })
      return
    }
    setBusy(true)
    setMsg({ text: 'İşlem yapılıyor...', kind: '' })
    try {
      if (mode === 'signup') {
        const res = await signUp(email, password)
        if (res.needsConfirm) {
          setMsg({
            text: 'Hesap oluşturuldu! E-posta kutundaki doğrulama linkine tıklayıp giriş yapabilirsin.',
            kind: 'ok',
          })
          setMode('signin')
        } else {
          setSession(res.session)
          onAuthChange?.(res.session)
          setPassword('')
          setMsg({ text: `Hoş geldin: ${res.session.user.email}`, kind: 'ok' })
          await loadChats()
        }
      } else {
        const s = await signIn(email, password)
        setSession(s)
        onAuthChange?.(s)
        setPassword('')
        setMsg({ text: `Giriş yapıldı: ${s.user.email}`, kind: 'ok' })
        await loadChats()
      }
    } catch (err) {
      setMsg({ text: err.message || 'İşlem başarısız.', kind: 'err' })
    } finally {
      setBusy(false)
    }
  }

  async function handleSignOut() {
    await signOut()
    setSession(null)
    setChats([])
    setActiveChat(null)
    onAuthChange?.(null)
    setMsg({ text: 'Çıkış yapıldı.', kind: '' })
  }

  async function handleDelete(chat) {
    try {
      await deleteChat(chat.id)
      if (activeChat?.id === chat.id) setActiveChat(null)
      await loadChats()
    } catch (err) {
      setMsg({ text: err.message || 'Silinemedi.', kind: 'err' })
    }
  }

  if (!open) return null

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <h3>GravityLocal Hesabı</h3>
            <p className="modal-sub">
              {session ? session.user?.email : 'Sohbetlerini bulutta sakla ve istediğin yerden kurtar'}
            </p>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Kapat">
            ✕
          </button>
        </div>

        {!session ? (
          <form className="modal-form" onSubmit={handleSubmit}>
            <div className="auth-tabs">
              <button
                type="button"
                className={mode === 'signin' ? 'active' : ''}
                onClick={() => setMode('signin')}
              >
                Giriş Yap
              </button>
              <button
                type="button"
                className={mode === 'signup' ? 'active' : ''}
                onClick={() => setMode('signup')}
              >
                Hesap Oluştur
              </button>
            </div>
            <label>
              <span>E-posta</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ornek@posta.com"
                autoComplete="email"
                required
              />
            </label>
            <label>
              <span>Şifre</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="En az 6 karakter"
                autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                required
              />
            </label>
            <button type="submit" className="btn-primary modal-submit" disabled={busy}>
              {busy ? 'Bekleniyor...' : mode === 'signup' ? 'Hesap Oluştur' : 'Giriş Yap'}
            </button>
          </form>
        ) : (
          <div className="cloud-body">
            <div className="cloud-toolbar">
              <button type="button" className="btn-secondary small" onClick={loadChats} disabled={busy}>
                ↻ Yenile
              </button>
              <button type="button" className="btn-danger small" onClick={handleSignOut}>
                Çıkış Yap
              </button>
            </div>

            {activeChat ? (
              <div className="chat-preview">
                <div className="chat-preview-head">
                  <button
                    type="button"
                    className="btn-secondary small"
                    onClick={() => setActiveChat(null)}
                  >
                    ← Listeye Dön
                  </button>
                  <strong>{activeChat.title}</strong>
                </div>
                <div className="chat-messages">
                  {(activeChat.messages || []).map((m, idx) => (
                    <div key={idx} className={`chat-bubble ${m.role}`}>
                      <span className="chat-role">{m.role === 'user' ? 'Sen' : 'Ajan'}</span>
                      <p>{m.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <ul className="cloud-list">
                {chats.length === 0 ? (
                  <li className="cloud-empty">
                    Henüz yedeklenmiş sohbet yok. IDE içinde giriş yaptığında sohbetlerin otomatik
                    buraya düşer.
                  </li>
                ) : (
                  chats.map((c) => (
                    <li key={c.id} className="cloud-item">
                      <button
                        type="button"
                        className="cloud-item-main"
                        onClick={() => setActiveChat(c)}
                      >
                        <strong>{c.title}</strong>
                        <span>
                          {(c.messages || []).length} mesaj · {c.model || 'model'} ·{' '}
                          {String(c.updated_at || '').slice(0, 16).replace('T', ' ')}
                        </span>
                      </button>
                      <button
                        type="button"
                        className="cloud-del"
                        onClick={() => handleDelete(c)}
                        title="Sil"
                      >
                        Sil
                      </button>
                    </li>
                  ))
                )}
              </ul>
            )}
          </div>
        )}

        {msg.text && <p className={`modal-msg ${msg.kind}`}>{msg.text}</p>}
      </div>
    </div>
  )
}
