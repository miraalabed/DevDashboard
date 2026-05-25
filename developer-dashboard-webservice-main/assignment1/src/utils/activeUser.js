export const ACTIVE_USER_KEY = 'dev-dashboard-last-user'

export function getActiveUsername(fallback = '') {
  const params = new URLSearchParams(window.location.hash.split('?')[1])
  const fromUrl = params.get('username') || params.get('user')
  if (fromUrl) return fromUrl

  return localStorage.getItem(ACTIVE_USER_KEY) || fallback
}

export function setActiveUsername(username) {
  const trimmed = username.trim()
  if (!trimmed) return ''

  localStorage.setItem(ACTIVE_USER_KEY, trimmed)
  sessionStorage.setItem('selectedUsername', trimmed)
  return trimmed
}
