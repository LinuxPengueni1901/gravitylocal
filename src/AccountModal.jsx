import { useEffect, useState } from 'react'
import { deleteChat, getSession, listChats, signIn, signOut, signUp } from './supabase'
import { COPY } from './i18n'

export default function AccountModal({ open, lang = 'tr', onClose, onAuthChange }) {
  const m = (COPY[lang] || COPY.tr).modal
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
    setMsg({ text: '', kind: '' })
    if (cur) {
      loadChats()
    }
  }, [open])

  async function loadChats() {
    setBusy(true)
    setMsg({ text: m.loadingChats, kind: '' })
    try {
      const rows = await listChats()
      setChats(rows)
      setMsg({ text: m.foundChats(rows.length), kind: 'ok' })
    } catch (err) {
      setMsg({ text: err.message || m.loadError, kind: 'err' })
    } finally {
      setBusy(false)
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!email.trim() || !password) {
      setMsg({ text: m.emptyCreds, kind: 'err' })
      return
    }
    setBusy(true)
    setMsg({ text: m.working, kind: '' })
    try {
      if (mode === 'signup') {
        const res = await signUp(email, password)
        if (res.needsConfirm) {
          setMsg({ text: m.confirmEmail, kind: 'ok' })
          setMode('signin')
        } else {
          setSession(res.session)
          onAuthChange?.(res.session)
          setPassword('')
          setMsg({ text: m.welcome(res.session.user.email), kind: 'ok' })
          await loadChats()
        }
      } else {
        const s = await signIn(email, password)
        setSession(s)
        onAuthChange?.(s)
        setPassword('')
        setMsg({ text: m.signedIn(s.user.email), kind: 'ok' })
        await loadChats()
      }
    } catch (err) {
      setMsg({ text: err.message || m.actionFailed, kind: 'err' })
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
    setMsg({ text: m.signedOut, kind: '' })
  }

  async function handleDelete(chat) {
    try {
      await deleteChat(chat.id)
      if (activeChat?.id === chat.id) setActiveChat(null)
      await loadChats()
    } catch (err) {
      setMsg({ text: err.message || m.deleteError, kind: 'err' })
    }
  }

  if (!open) return null

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <h3>{m.title}</h3>
            <p className="modal-sub">{session ? session.user?.email : m.subtitleGuest}</p>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label={m.close}>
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
                {m.signin}
              </button>
              <button
                type="button"
                className={mode === 'signup' ? 'active' : ''}
                onClick={() => setMode('signup')}
              >
                {m.signup}
              </button>
            </div>
            <label>
              <span>{m.email}</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={m.emailPlaceholder}
                autoComplete="email"
                required
              />
            </label>
            <label>
              <span>{m.password}</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={m.passwordPlaceholder}
                autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                required
              />
            </label>
            <button type="submit" className="btn-primary modal-submit" disabled={busy}>
              {busy ? m.waiting : mode === 'signup' ? m.signup : m.signin}
            </button>
          </form>
        ) : (
          <div className="cloud-body">
            <div className="cloud-toolbar">
              <button type="button" className="btn-secondary small" onClick={loadChats} disabled={busy}>
                {m.refresh}
              </button>
              <button type="button" className="btn-danger small" onClick={handleSignOut}>
                {m.signout}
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
                    {m.backToList}
                  </button>
                  <strong>{activeChat.title}</strong>
                </div>
                <div className="chat-messages">
                  {(activeChat.messages || []).map((msgItem, idx) => (
                    <div key={idx} className={`chat-bubble ${msgItem.role}`}>
                      <span className="chat-role">
                        {msgItem.role === 'user' ? m.roleUser : m.roleAgent}
                      </span>
                      <p>{msgItem.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <ul className="cloud-list">
                {chats.length === 0 ? (
                  <li className="cloud-empty">{m.empty}</li>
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
                          {(c.messages || []).length} {m.messagesWord} · {c.model || 'model'} ·{' '}
                          {String(c.updated_at || '').slice(0, 16).replace('T', ' ')}
                        </span>
                      </button>
                      <button
                        type="button"
                        className="cloud-del"
                        onClick={() => handleDelete(c)}
                        title={m.delete}
                      >
                        {m.delete}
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
