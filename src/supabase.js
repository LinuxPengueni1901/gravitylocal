const SUPABASE_URL = 'https://bmlopmkgakbowsqfrcbt.supabase.co'
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_obOqG8bbsGLuKW14C_SlVw_qpjnAr84'
const SESSION_KEY = 'gravitylocal_supabase_session'

function readSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function saveSession(data) {
  const expiresAt = data.expires_at
    ? Number(data.expires_at)
    : data.expires_in
      ? Math.floor(Date.now() / 1000) + Number(data.expires_in)
      : 0
  const session = {
    access_token: data.access_token || '',
    refresh_token: data.refresh_token || '',
    expires_at: expiresAt,
    user: data.user || readSession()?.user || null,
  }
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  return session
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY)
}

function headers(accessToken = '', extra = {}) {
  const h = {
    apikey: SUPABASE_PUBLISHABLE_KEY,
    'Content-Type': 'application/json',
    ...extra,
  }
  if (accessToken) {
    h.Authorization = `Bearer ${accessToken}`
  }
  return h
}

async function parseError(res) {
  try {
    const data = await res.json()
    return data.msg || data.error_description || data.message || data.error || `HTTP ${res.status}`
  } catch {
    return `HTTP ${res.status}`
  }
}

export function getSession() {
  const s = readSession()
  if (!s || !s.access_token || !s.user?.id) return null
  return s
}

async function refreshIfNeeded() {
  const s = getSession()
  if (!s) throw new Error('Önce hesabınıza giriş yapın.')
  if (s.expires_at && Date.now() / 1000 > s.expires_at - 60) {
    if (!s.refresh_token) {
      clearSession()
      throw new Error('Oturum süresi doldu; lütfen yeniden giriş yapın.')
    }
    const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`, {
      method: 'POST',
      headers: headers(),
      body: JSON.stringify({ refresh_token: s.refresh_token }),
    })
    if (!res.ok) {
      clearSession()
      throw new Error('Oturum yenilenemedi; lütfen yeniden giriş yapın.')
    }
    const next = saveSession(await res.json())
    return next.access_token
  }
  return s.access_token
}

export async function signUp(email, password) {
  const res = await fetch(`${SUPABASE_URL}/auth/v1/signup`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify({ email: email.trim(), password }),
  })
  if (!res.ok) throw new Error(await parseError(res))
  const data = await res.json()
  if (data.access_token) {
    return { needsConfirm: false, session: saveSession(data) }
  }
  return { needsConfirm: true, session: null }
}

export async function signIn(email, password) {
  const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify({ email: email.trim(), password }),
  })
  if (!res.ok) throw new Error(await parseError(res))
  const data = await res.json()
  if (!data.access_token) throw new Error('Geçersiz giriş yanıtı alındı.')
  return saveSession(data)
}

export async function signOut() {
  const s = getSession()
  if (s?.access_token) {
    try {
      await fetch(`${SUPABASE_URL}/auth/v1/logout`, {
        method: 'POST',
        headers: headers(s.access_token),
      })
    } catch {
      // ignore network errors during sign out
    }
  }
  clearSession()
}

export async function listChats() {
  const token = await refreshIfNeeded()
  const params = new URLSearchParams({
    select: 'id,client_chat_id,title,model,workspace,messages,updated_at',
    order: 'updated_at.desc',
    limit: '100',
  })
  const res = await fetch(`${SUPABASE_URL}/rest/v1/chats?${params}`, {
    headers: headers(token),
  })
  if (!res.ok) throw new Error(await parseError(res))
  const data = await res.json()
  return Array.isArray(data) ? data : []
}

export async function deleteChat(id) {
  const token = await refreshIfNeeded()
  const res = await fetch(`${SUPABASE_URL}/rest/v1/chats?id=eq.${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: headers(token),
  })
  if (!res.ok) throw new Error(await parseError(res))
}
