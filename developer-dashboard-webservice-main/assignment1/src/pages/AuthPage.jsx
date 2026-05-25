import { useState } from 'react'
import Button from '../components/Button'
import Card from '../components/Card'
import { useAuth } from '../context/useAuth'
import { useLanguage } from '../context/useLanguage'

function AuthPage({ mode = 'login' }) {
  const { signIn, register } = useAuth()
  const { t } = useLanguage()
  const isRegister = mode === 'register'
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setError('')

    const formData = new FormData(event.currentTarget)
    const payload = {
      name: formData.get('name') || '',
      email: formData.get('email') || '',
      password: formData.get('password') || '',
    }

    try {
      if (isRegister) {
        register(payload)
        return
      }

      signIn(payload)
    } catch (authError) {
      setError(authError.message || t.common.error)
    }
  }

  return (
    <section className="auth-page">
      <Card className="auth-card">
        <h1>{isRegister ? t.auth.registerTitle : t.auth.loginTitle}</h1>
        <form onSubmit={handleSubmit}>
          {isRegister && (
            <label>
              <span>{t.auth.name}</span>
              <input name="name" autoComplete="name" required />
            </label>
          )}
          <label>
            <span>{t.auth.email}</span>
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            <span>{t.auth.password}</span>
            <input
              name="password"
              type="password"
              autoComplete={isRegister ? 'new-password' : 'current-password'}
              required
            />
          </label>
          {error && <p className="auth-error">{error}</p>}
          <Button type="submit">{isRegister ? t.auth.register : t.auth.signIn}</Button>
        </form>
      </Card>
    </section>
  )
}

export default AuthPage
