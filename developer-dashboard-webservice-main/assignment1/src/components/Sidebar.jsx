import { useEffect, useState } from 'react'
import { useAuth } from '../context/useAuth'
import { useLanguage } from '../context/useLanguage'
import { getActiveUsername, setActiveUsername } from '../utils/activeUser'

function getNavItems() {
  const username = getActiveUsername('')
  const userQuery = username ? `?username=${encodeURIComponent(username)}` : ''

  return [
    ['home', '#/', 'home'],
    ['dashboard', `#/dashboard${userQuery}`, 'grid'],
    ['repositories', `#/repositories${userQuery}`, 'repo'],
    ['activity', `#/activity${userQuery}`, 'activity'],
    ['compare', '#/compare', 'compare'],
    ['settings', '#/settings', 'settings'],
    ['about', '#/about', 'info'],
  ]
}

function getCurrentPath() {
  return window.location.hash.replace('#', '').split('?')[0] || '/'
}

function Sidebar() {
  const { isAuthenticated, signOut } = useAuth()
  const { t } = useLanguage()
  const [currentPath, setCurrentPath] = useState(getCurrentPath)
  const [navItems, setNavItems] = useState(getNavItems)

  useEffect(() => {
    function handleHashChange() {
      const username = getActiveUsername('')
      if (username) setActiveUsername(username)
      setCurrentPath(getCurrentPath())
      setNavItems(getNavItems())
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  return (
    <aside className="sidebar">
      <a className="sidebar-brand" href="#/dashboard">
        <span className="brand-icon">&lt;/&gt;</span>
        <span>{t.appName}</span>
      </a>

      <nav className="side-links">
 {navItems.map(([key, href, icon]) => {
  const path = href.replace('#', '').split('?')[0]
  const isActive = currentPath === path

  return (
    <a
      key={key}
      href={href}
      className={isActive ? 'active' : ''}
    >
      <SidebarIcon name={icon} />
      <span>{t.nav[key]}</span>
    </a>
  )
})}
       
      </nav>

      <div className="sidebar-auth">
        {isAuthenticated ? (
          <button className="sidebar-logout" onClick={signOut}>
            <SidebarIcon name="logout" />
            <span>{t.auth.signOut}</span>
          </button>
        ) : (
          <a className="sidebar-login" href="#/login">
            {t.auth.signIn}
          </a>
        )}
      </div>
    </aside>
  )
}

function SidebarIcon({ name }) {
  const icons = {
    home: <path d="M3 12l9-9 9 9v9a2 2 0 0 1-2 2h-4v-6H9v6H5a2 2 0 0 1-2-2z" />,
    grid: (
      <>
        <rect x="4" y="4" width="6" height="6" />
        <rect x="14" y="4" width="6" height="6" />
        <rect x="4" y="14" width="6" height="6" />
        <rect x="14" y="14" width="6" height="6" />
      </>
    ),
    repo: <path d="M4 6h16v12H4z" />,
    activity: <path d="M3 12h4l2-7 4 14 2-7h6" />,
    compare: <path d="M7 8h10v8H7z" />,
    settings: <circle cx="12" cy="12" r="3" />,
    info: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 10v6" />
      </>
    ),
    logout: <path d="M10 5h4v14h-4" />,
  }

  return (
    <svg className="sidebar-icon" viewBox="0 0 24 24">
      {icons[name]}
    </svg>
  )
}

export default Sidebar
