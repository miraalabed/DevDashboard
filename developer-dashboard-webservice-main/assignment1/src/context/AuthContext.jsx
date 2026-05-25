import { useCallback, useMemo, useState } from 'react'
import {
  clearAuth,
  createFakeToken,
  getStoredAuth,
  getStoredUsers,
  storeAuth,
  storeUsers,
} from '../auth/authStorage'
import { AuthContext } from './authContextObject'

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => getStoredAuth())

  const signIn = useCallback(({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase()
    const users = getStoredUsers()
    const existingUser = users.find((user) => user.email === normalizedEmail)

    if (!existingUser || existingUser.password !== password) {
      throw new Error('Invalid email or password')
    }

    const nextAuth = {
      token: createFakeToken(normalizedEmail),
      user: {
        email: existingUser.email,
        name: existingUser.name,
      },
    }

    storeAuth(nextAuth)
    setAuth(nextAuth)
    window.location.hash = '/dashboard'
  }, [])

  const register = useCallback(({ email, name, password }) => {
    const normalizedEmail = email.trim().toLowerCase()
    const users = getStoredUsers()
    const existingUser = users.find((user) => user.email === normalizedEmail)

    if (existingUser) {
      throw new Error('This email is already registered')
    }

    const nextUser = {
      email: normalizedEmail,
      name: name || normalizedEmail.split('@')[0],
      password,
    }

    storeUsers([...users, nextUser])

    const nextAuth = {
      token: createFakeToken(normalizedEmail),
      user: {
        email: nextUser.email,
        name: nextUser.name,
      },
    }

    storeAuth(nextAuth)
    setAuth(nextAuth)
    window.location.hash = '/dashboard'
  }, [])

  const signOut = useCallback(() => {
    clearAuth()
    setAuth(null)
    window.location.hash = '/'
  }, [])

  const value = useMemo(
    () => ({
      user: auth?.user ?? null,
      token: auth?.token ?? null,
      isAuthenticated: Boolean(auth?.token),
      signIn,
      register,
      signOut,
    }),
    [auth, signIn, register, signOut],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
