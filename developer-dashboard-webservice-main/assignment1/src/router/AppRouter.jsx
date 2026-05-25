import { useEffect, useMemo, useState } from 'react'
import { useAuth } from '../context/useAuth'
import { useLanguage } from '../context/useLanguage'
import Activity from '../pages/Activity'
import Settings from '../pages/Settings'

import DashboardLayout from '../layouts/DashboardLayout'
import MainLayout from '../layouts/MainLayout'

import AuthPage from '../pages/AuthPage'
import Compare from '../pages/Compare'
import Dashboard from '../pages/Dashboard'
import Landing from '../pages/Landing'
import PagePlaceholder from '../pages/PagePlaceholder'
import Repositories from '../pages/Repositories'
import RepositoryDetails from '../pages/RepositoryDetails'
import AboutPage from '../pages/AboutPage'
import News from '../pages/News'

const publicRoutes = {
  '/': Landing,
  '/login': () => <AuthPage mode="login" />,
  '/register': () => <AuthPage mode="register" />,
  '/about': AboutPage,
  '/AboutPage': AboutPage,
  '/news': News,
}

const protectedRoutes = {
  '/dashboard': Dashboard,
  '/repositories': Repositories,
  '/repository-details': RepositoryDetails,
  '/compare': Compare,
  '/activity': Activity,
  '/settings': Settings,
}

function getHashPath() {
  const [path] = window.location.hash.replace('#', '').split('?')
  return path || '/'
}

function AppRouter() {
  const [path, setPath] = useState(getHashPath)

  const { isAuthenticated } = useAuth()
  const { t } = useLanguage()

  const isProtectedPath = Boolean(protectedRoutes[path])

  useEffect(() => {
    function handleHashChange() {
      setPath(getHashPath())
    }

    window.addEventListener('hashchange', handleHashChange)

    return () => {
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [])

  useEffect(() => {
    if (isProtectedPath && !isAuthenticated) {
      window.location.hash = '/login'
    }
  }, [isProtectedPath, isAuthenticated])

  const route = useMemo(() => {
    const PublicPage = publicRoutes[path]
    const ProtectedPage = protectedRoutes[path]

    if (ProtectedPage) {
      if (!isAuthenticated) {
        return {
          Layout: MainLayout,
          Page: () => <AuthPage mode="login" />,
        }
      }

      return {
        Layout: DashboardLayout,
        Page: ProtectedPage,
      }
    }

    if (PublicPage) {
      return {
        Layout: MainLayout,
        Page: PublicPage,
      }
    }

    return {
      Layout: MainLayout,
      Page: () => <PagePlaceholder title={t.pages.notFound} />,
    }
  }, [path, isAuthenticated, t.pages.notFound])

  const { Layout, Page } = route

  return (
    <Layout>
      <Page />
    </Layout>
  )
}

export default AppRouter
