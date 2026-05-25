import { useEffect, useMemo, useState } from 'react'
import Button from '../components/Button'
import Card from '../components/Card'
import Loader from '../components/Loader'
import RepoCard from '../components/RepoCard'
import { getGithubRepositories } from '../api/githubApi'
import { useLanguage } from '../context/useLanguage'
import { getActiveUsername, setActiveUsername } from '../utils/activeUser'

const repoViews = {
  recent: {
    filter: () => true,
    sort: (a, b) => {
      const dateDiff = new Date(b.updated_at) - new Date(a.updated_at)
      return dateDiff || a.name.localeCompare(b.name)
    },
  },
  stars: {
    filter: (repo) => repo.stargazers_count > 0,
    sort: (a, b) => {
      const starsDiff = b.stargazers_count - a.stargazers_count
      return starsDiff || a.name.localeCompare(b.name)
    },
  },
  forks: {
    filter: (repo) => repo.forks_count > 0,
    sort: (a, b) => {
      const forksDiff = b.forks_count - a.forks_count
      return forksDiff || a.name.localeCompare(b.name)
    },
  },
}

function getRepositoryPageState() {
  const [, queryString = ''] = window.location.hash.split('?')
  const params = new URLSearchParams(queryString)

  const username = params.get('username') || getActiveUsername('')
  if (username) setActiveUsername(username)
  const search = params.get('search') || ''
  const tab = repoViews[params.get('tab')] ? params.get('tab') : 'recent'

  return {
    username,
    query: username,
    search,
    sortBy: tab,
  }
}

function Repositories() {
  const { t } = useLanguage()

  const [pageState, setPageState] = useState(getRepositoryPageState)

  const { username, query, search, sortBy } = pageState

  const [repositories, setRepositories] = useState([])
  const [status, setStatus] = useState('idle')

  useEffect(() => {
    function handleHashChange() {
      setPageState(getRepositoryPageState())
    }

    window.addEventListener('hashchange', handleHashChange)

    return () => {
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [])

  useEffect(() => {
    let ignore = false

    async function loadRepositories() {
      if (!username) {
        setRepositories([])
        setStatus('idle')
        return
      }

      setStatus('loading')

      try {
        const data = await getGithubRepositories(username)

        if (!ignore) {
          setRepositories(data)
          setStatus('success')
        }
      } catch {
        if (!ignore) {
          setRepositories([])
          setStatus('error')
        }
      }
    }

    loadRepositories()

    return () => {
      ignore = true
    }
  }, [username])

  const visibleRepositories = useMemo(() => {
    return repositories
      .filter(repoViews[sortBy].filter)
      .filter((repo) => {
        const term = search.trim().toLowerCase()

        if (!term) {
          return true
        }

        return (
          repo.name.toLowerCase().includes(term) ||
          (repo.description || '').toLowerCase().includes(term) ||
          (repo.language || '').toLowerCase().includes(term)
        )
      })
      .sort(repoViews[sortBy].sort)
  }, [repositories, search, sortBy])

  const viewCounts = useMemo(() => {
    return {
      recent: repositories.length,
      stars: repositories.filter(repoViews.stars.filter).length,
      forks: repositories.filter(repoViews.forks.filter).length,
    }
  }, [repositories])

  function handleSubmit(event) {
    event.preventDefault()

    const nextUsername = query.trim()

    if (nextUsername) {
      setActiveUsername(nextUsername)
      updateRepositoryRoute({
        username: nextUsername,
        search,
        tab: sortBy,
      })
    }
  }

  function updateQuery(value) {
    setPageState((current) => ({
      ...current,
      query: value,
    }))
  }

  function updateSearch(value) {
    setPageState((current) => ({
      ...current,
      search: value,
    }))

    updateRepositoryRoute({
      username,
      search: value,
      tab: sortBy,
    })
  }

  function updateTab(tab) {
    setPageState((current) => ({
      ...current,
      sortBy: tab,
    }))

    updateRepositoryRoute({
      username,
      search,
      tab,
    })
  }

  return (
    <section className="dashboard-page repositories-page">
      <div className="page-header">
        <div>
          <h1>{t.pages.repositories}</h1>
          <p>
            Search a GitHub username to list repositories,
            sort them, and open details.
          </p>
        </div>
      </div>

      <Card className="repository-toolbar-card">
        <form className="repository-toolbar" onSubmit={handleSubmit}>
          <label>
            <span>GitHub username</span>

            <input
              value={query}
              onChange={(event) => updateQuery(event.target.value)}
              placeholder="octocat"
            />
          </label>

          <label>
            <span>Search repositories</span>

            <input
              value={search}
              onChange={(event) => updateSearch(event.target.value)}
              placeholder="Search repositories..."
            />
          </label>

          <div className="sort-actions" aria-label="Sort repositories">
            <button
              className={sortBy === 'recent' ? 'active' : ''}
              type="button"
              onClick={() => updateTab('recent')}
            >
              Recent <span>{viewCounts.recent}</span>
            </button>

            <button
              className={sortBy === 'stars' ? 'active' : ''}
              type="button"
              onClick={() => updateTab('stars')}
            >
              Stars <span>{viewCounts.stars}</span>
            </button>

            <button
              className={sortBy === 'forks' ? 'active' : ''}
              type="button"
              onClick={() => updateTab('forks')}
            >
              Forks <span>{viewCounts.forks}</span>
            </button>
          </div>

          <Button type="submit">Load</Button>
        </form>
      </Card>

      {status === 'idle' && (
        <Card className="empty-state-card">
          <h2>No repositories loaded yet</h2>
          <p>Enter a GitHub username above and press Load.</p>
        </Card>
      )}

      {status === 'loading' && <Loader />}

      {status === 'error' && (
        <Card className="empty-state-card">
          <h2>User not found</h2>

          <p>
            This GitHub username does not exist or
            could not be loaded. Try another one.
          </p>
        </Card>
      )}

      {status === 'success' && (
        <>
          {visibleRepositories.length === 0 ? (
            <Card className="empty-state-card">
              <h2>No matching repositories</h2>

              <p>
                Try another tab or change the repository
                search keyword.
              </p>
            </Card>
          ) : (
            <div className="repositories-grid">
              {visibleRepositories.map((repo) => (
                <RepoCard
                  key={repo.id}
                  repo={repo}
                  actionLabel="Show Details"
                />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  )
}

function updateRepositoryRoute({ username, search, tab }) {
  if (!username) {
    return
  }

  const params = new URLSearchParams({
    username,
    tab,
  })

  if (search) {
    params.set('search', search)
  }

  window.location.hash = `/repositories?${params.toString()}`
}

export default Repositories
