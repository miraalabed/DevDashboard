const AUTH_STORAGE_KEY = 'dev-dashboard-auth'
const USERS_STORAGE_KEY = 'dev-dashboard-users'

export function createFakeToken(email) {
  return btoa(JSON.stringify({ email, issuedAt: Date.now() }))
}

export function getStoredAuth() {
  const rawAuth = localStorage.getItem(AUTH_STORAGE_KEY)

  if (!rawAuth) {
    return null
  }

  try {
    return JSON.parse(rawAuth)
  } catch {
    localStorage.removeItem(AUTH_STORAGE_KEY)
    return null
  }
}

export function storeAuth(auth) {
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(auth))
}

export function clearAuth() {
  localStorage.removeItem(AUTH_STORAGE_KEY)
}

export function getStoredUsers() {
  const rawUsers = localStorage.getItem(USERS_STORAGE_KEY)

  if (!rawUsers) {
    return []
  }

  try {
    return JSON.parse(rawUsers)
  } catch {
    localStorage.removeItem(USERS_STORAGE_KEY)
    return []
  }
}

export function storeUsers(users) {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users))
}
