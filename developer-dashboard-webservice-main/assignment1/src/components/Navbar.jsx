import { useAuth } from '../context/useAuth'
import { useLanguage } from '../context/useLanguage'
import { useTheme } from '../context/useTheme'

function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const { language, t, toggleLanguage } = useLanguage()
  const { isAuthenticated, signOut } = useAuth()

  return (
    <header className="top-navbar">
      {/* Brand */}
      <a className="brand" href="#/" aria-label="DevDashboard home">
        <span className="brand-icon">&lt;/&gt;</span>
        <span>{t.appName}</span>
      </a>

      {/* Navigation */}
      <nav className="top-links" aria-label="Primary navigation">
        <a href="#/">{t.nav.home}</a>
        {/* <a href="#/dashboard">{t.nav.dashboard}</a> */}
        <a href="#/compare">{t.nav.compare}</a>
        <a href="#/repositories">{t.nav.repositories}</a>
        <a href="#/about">{t.nav.about}</a>
        <a href="#/news">{t.nav.news}</a>
      </nav>

      {/* Toolbar */}
      <div className="toolbar" aria-label="Display and account controls">

        {/* Language toggle */}
        <button
          type="button"
          className="icon-button"
          onClick={toggleLanguage}
          aria-label="Toggle language"
          title={language === 'en' ? 'Switch to Arabic' : 'Switch to English'}
        >
          {language === 'en' ? 'AR' : 'EN'}
        </button>

        {/* Theme toggle */}
        <button
          type="button"
          className="icon-button"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          title="Toggle theme"
        >
          {theme === 'dark' ? <MoonIcon /> : <SunIcon />}
        </button>

        {/* Auth */}
        {isAuthenticated ? (
          <button
            type="button"
            className="ghost-button"
            onClick={signOut}
          >
            {t.auth.signOut}
          </button>
        ) : (
          <>
            <a className="ghost-button link-button" href="#/login">
              {t.auth.signIn}
            </a>

            <a className="primary-button link-button" href="#/register">
              {t.auth.register}
            </a>
          </>
        )}
      </div>
    </header>
  )
}

export default Navbar

/* ================= Icons ================= */

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.9 4.9 1.4 1.4" />
      <path d="m17.7 17.7 1.4 1.4" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m4.9 19.1 1.4-1.4" />
      <path d="m17.7 6.3 1.4-1.4" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 14.5A7.5 7.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" />
    </svg>
  )
}