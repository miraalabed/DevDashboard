import { useEffect, useState } from 'react'

import { getGithubUser, getGithubUserRepos } from '../api/githubApi'

import {
  calculateLanguages,
  calculateTotalStars,
} from '../utils/helpers'

import { calculateScore } from '../utils/calculateScore'
import { formatDate } from '../utils/formatDate'

import Card from '../components/Card'
import StatCard from '../components/StatCard'
import RepoCard from '../components/RepoCard'
import LanguagesChart from '../components/LanguagesChart'
import RepositoryActivityChart from '../components/RepositoryActivityChart'
import Loader from '../components/Loader'

import { useLanguage } from '../context/useLanguage'
import { getActiveUsername, setActiveUsername } from '../utils/activeUser'

function getInitialUsername() {
  const username = getActiveUsername('')
  if (username) setActiveUsername(username)
  return username
}

function Dashboard() {
  const { t, language } = useLanguage()

  const [username, setUsername] = useState(getInitialUsername)
  const [query, setQuery] = useState(getInitialUsername)
  const [user, setUser] = useState(null)
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Listen for hash changes
  useEffect(() => {
    function handleHashChange() {
      const hash = window.location.hash
      const params = new URLSearchParams(hash.split('?')[1])
      const fromUrl = params.get('username')
      if (fromUrl) {
        const nextUsername = setActiveUsername(fromUrl)
        setUsername(nextUsername)
        setQuery(nextUsername)
      } else {
        const last = getActiveUsername('')
        setUsername(last)
        setQuery(last)
      }
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  // Fetch data whenever username changes
  useEffect(() => {
    let ignore = false

    async function loadData() {
      if (!username) {
        if (!ignore) {
          setUser(null)
          setRepos([])
          setError(null)
          setLoading(false)
        }
        return
      }

      try {
        setLoading(true)
        setError(null)

        const [userData, reposData] = await Promise.all([
          getGithubUser(username),
          getGithubUserRepos(username),
        ])

        if (!ignore) {
          setUser(userData)
          setRepos(reposData)
        }
      } catch {
        if (!ignore) {
          setError(t.errors.developerNotFound)
          setUser(null)
          setRepos([])
        }
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    loadData()
    return () => { ignore = true }
  }, [username, t])

  function handleSearch(e) {
    e.preventDefault()
    const trimmed = query.trim()
    if (!trimmed) return
    const nextUsername = setActiveUsername(trimmed)
    window.location.hash = `/dashboard?username=${nextUsername}`
  }

  const dir = language === 'ar' ? 'rtl' : 'ltr'
  const cls = `dashboard ${language === 'ar' ? 'rtl' : ''}`

  // ── Empty state: no username at all ──────────────────────────────────
  if (!username) {
    return (
      <div className={cls} dir={dir}>
        <h1>{t.dashboard.title}</h1>
        <Card className="empty-state-card">
          <h2>Search for a Developer</h2>
          <p>Enter a GitHub username to view their profile and stats.</p>
          <form className="repository-toolbar" onSubmit={handleSearch} style={{ marginTop: '1rem' }}>
            <label>
              <span>GitHub username</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. torvalds"
                autoFocus
              />
            </label>
            <button type="submit" className="btn">Load</button>
          </form>
        </Card>
      </div>
    )
  }

  if (loading) return <Loader />

  // ── Error state ───────────────────────────────────────────────────────
  if (error) {
    return (
      <div className={cls} dir={dir}>
        <h1>{t.dashboard.title}</h1>
        <Card className="empty-state-card">
          <h2>{error}</h2>
          <p>Check the username and try again.</p>
          <form className="repository-toolbar" onSubmit={handleSearch} style={{ marginTop: '1rem' }}>
            <label>
              <span>GitHub username</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. torvalds"
                autoFocus
              />
            </label>
            <button type="submit" className="btn">Load</button>
          </form>
        </Card>
      </div>
    )
  }

  if (!user) return null

  // ── Main dashboard ────────────────────────────────────────────────────
  const totalStars = calculateTotalStars(repos)
  const languages = calculateLanguages(repos)
  const score = calculateScore({
    repositories: user.public_repos,
    followers: user.followers,
    stars: totalStars,
  })
  const recentRepos = repos.slice(0, 4)
  const activityData = [...repos]
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 5)
    .map((repo) => ({
      name: repo.name.length > 10 ? repo.name.slice(0, 10) + '…' : repo.name,
      stars: repo.stargazers_count,
    }))

  return (
    <div className={cls} dir={dir}>
      <h1>{t.dashboard.title}</h1>

      <div className="dashboard-grid">

        {/* Column 1 */}
        <div className="dashboard-col">

          <Card className="profile-card">
            <div className="profile-top-row">
              <img src={user.avatar_url} alt={user.login} className="profile-avatar" />
              <div className="profile-name-section">
                <h2>
                  {user.name || user.login}
                  <span className="verified-badge">✓</span>
                </h2>
                <p className="profile-username">@{user.login}</p>
              </div>
            </div>
            <div className="profile-meta">
              {user.location && <span>📍 {user.location}</span>}
              <span>🗓 {t.profile.joined} {formatDate(user.created_at)}</span>
            </div>
          </Card>

          <Card className="score-card">
            <h3>{t.dashboard.developerScore}</h3>
            <strong className="score-value">{score.toLocaleString()}</strong>
            <p className="score-desc">{t.dashboard.scoreDescription}</p>
          </Card>

          <LanguagesChart languages={languages} />

        </div>

        {/* Column 2 */}
        <div className="dashboard-col">

          <div className="stats-2x2">
            <StatCard value={user.public_repos} label={t.stats.repositories} tone="violet" />
            <StatCard value={user.followers.toLocaleString()} label={t.stats.followers} tone="violet" />
            <StatCard value={user.following} label={t.stats.following} tone="violet" />
            <StatCard value={totalStars.toLocaleString()} label={t.stats.totalStars} tone="violet" />
          </div>

          <section className="recent-repos">
            <h3>{t.dashboard.recentRepositories}</h3>
            <div className="repos-grid">
              {recentRepos.map((repo) => (
                <RepoCard
                  key={repo.id}
                  repo={{
                    name: repo.name,
                    description: repo.description,
                    language: repo.language,
                    stars: repo.stargazers_count,
                    forks: repo.forks_count,
                    updated_at: repo.updated_at,
                  }}
                />
              ))}
            </div>
          </section>

        </div>

        {/* Column 3 */}
        <div className="dashboard-col">

          <RepositoryActivityChart activityData={activityData} />

          <Card className="quick-actions">
            <h3>{t.dashboard.quickActions}</h3>
            <div className="quick-actions-list">
              <a href={user.html_url} target="_blank" rel="noreferrer" className="quick-action-item">
                <span>{t.dashboard.viewOnGitHub}</span>
                <span>↗</span>
              </a>
              <a href={`#/repositories?username=${username}`} className="quick-action-item">
                <span>{t.dashboard.allRepositories}</span>
                <span>▣</span>
              </a>
              <a href={`#/compare?first=${username}`} className="quick-action-item">
                <span>{t.dashboard.compareWithOthers}</span>
                <span>⇄</span>
              </a>
            </div>
          </Card>

        </div>

      </div>
    </div>
  )
}

export default Dashboard
