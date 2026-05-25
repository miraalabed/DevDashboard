import { useEffect, useMemo, useState } from 'react'
import PagePlaceholder from './PagePlaceholder'
import Card from '../components/Card'
import Loader from '../components/Loader'
import StatCard from '../components/StatCard'
import {
  getGithubRepository,
  getGithubRepositoryContributors,
} from '../api/githubApi'
import { useLanguage } from '../context/useLanguage'
import { formatDate } from '../utils/formatDate'
import { formatCompactNumber } from '../utils/helpers'

function getRepoParams() {
  const [, query = ''] = window.location.hash.split('?')
  const params = new URLSearchParams(query)

  return {
    owner: params.get('owner') || 'octocat',
    repo: params.get('repo') || 'Spoon-Knife',
    backUsername: params.get('backUsername') || params.get('owner') || '',
    backSearch: params.get('backSearch') || '',
    backTab: params.get('backTab') || 'recent',
  }
}

function getBackHref({ backUsername, backSearch, backTab }) {
  const params = new URLSearchParams()

  if (backUsername) params.set('username', backUsername)
  if (backSearch) params.set('search', backSearch)
  if (backTab) params.set('tab', backTab)

  const query = params.toString()
  return query ? `#/repositories?${query}` : '#/repositories'
}

function RepositoryDetails() {
  const { t, language } = useLanguage()

  const [{ owner, repo, backUsername, backSearch, backTab }, setRepoParams] =
    useState(getRepoParams)

  const [repository, setRepository] = useState(null)
  const [contributors, setContributors] = useState([])
  const [status, setStatus] = useState('loading')

  // تحديث الرابط (hash change)
  useEffect(() => {
    function handleHashChange() {
      setRepoParams(getRepoParams())
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  // تحميل البيانات
  useEffect(() => {
    let ignore = false

    async function loadRepositoryDetails() {
      setStatus('loading')

      try {
        const [repoData, contributorsData] = await Promise.all([
          getGithubRepository(owner, repo),
          getGithubRepositoryContributors(owner, repo),
        ])

        if (!ignore) {
          setRepository(repoData)
          setContributors(contributorsData || [])
          setStatus('success')
        }
      } catch {
        if (!ignore) setStatus('error')
      }
    }

    loadRepositoryDetails()

    return () => {
      ignore = true
    }
  }, [owner, repo])

  // stats
  const stats = useMemo(() => {
    if (!repository) return []

    return [
      {
        label: t.repositoryDetails.stars,
        value: formatCompactNumber(repository.stargazers_count),
        tone: 'violet',
      },
      {
        label: t.repositoryDetails.forks,
        value: formatCompactNumber(repository.forks_count),
        tone: 'green',
      },
      {
        label: t.repositoryDetails.issues,
        value: formatCompactNumber(repository.open_issues_count),
        tone: 'amber',
      },
      {
        label: t.repositoryDetails.watchers,
        value: formatCompactNumber(repository.watchers_count),
        tone: 'violet',
      },
    ]
  }, [repository, t.repositoryDetails])

  // loading
  if (status === 'loading') {
    return (
      <section className="dashboard-page">
        <Loader />
      </section>
    )
  }

  // error
  if (status === 'error') {
    return (
      <section className="dashboard-page">
        <Card>
          <p className="eyebrow">{t.repositoryDetails.breadcrumb}</p>
          <h1>{t.common.error}</h1>
        </Card>
      </section>
    )
  }

  // fallback (إذا ما في repo)
  if (!repository) {
    return (
      <PagePlaceholder title={t.pages.repositoryDetails} />
    )
  }

  return (
    <section className="dashboard-page">
      {/* Header */}
      <div className="page-header">
        <div>
          <a
            className="back-link"
            href={getBackHref({ backUsername, backSearch, backTab })}
          >
            <span aria-hidden="true">&lt;</span>
            {t.repositoryDetails.backToRepositories}
          </a>

          <h1>
            {repository.owner.login} / {repository.name}
          </h1>

          <p>
            {repository.description ||
              t.repositoryDetails.descriptionFallback}
          </p>
        </div>

        <a
          className="primary-button link-button"
          href={repository.html_url}
          target="_blank"
          rel="noreferrer"
        >
          {t.repositoryDetails.openGithub}
        </a>
      </div>

      {/* Meta */}
      <div className="repo-meta-row">
        <span>{repository.private ? 'Private' : 'Public'}</span>
        <span>{repository.language || '-'}</span>
        <span>{repository.license?.name || '-'}</span>
        <span>
          {t.repositoryDetails.updated}:{' '}
          {formatDate(repository.updated_at, language)}
        </span>
      </div>

      {/* Stats */}
      <div className="detail-stats-grid">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      {/* Content */}
      <div className="repo-detail-grid">
        <Card className="repo-summary-card">
          <h2>{t.repositoryDetails.readme}</h2>

          <p>
            {repository.description ||
              t.repositoryDetails.descriptionFallback}
          </p>

          <dl>
            <div>
              <dt>{t.repositoryDetails.language}</dt>
              <dd>{repository.language || '-'}</dd>
            </div>

            <div>
              <dt>{t.repositoryDetails.contributors}</dt>
              <dd>{contributors.length}</dd>
            </div>

            <div>
              <dt>{t.repositoryDetails.updated}</dt>
              <dd>{formatDate(repository.updated_at, language)}</dd>
            </div>
          </dl>
        </Card>

        <Card className="contributors-card">
          <h2>{t.repositoryDetails.contributors}</h2>

          <div className="contributors-list">
            {contributors.map((c) => (
              <a
                key={c.id}
                href={c.html_url}
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src={c.avatar_url}
                  alt={c.login}
                />
                <span>{c.login}</span>
                <b>{formatCompactNumber(c.contributions)}</b>
              </a>
            ))}
          </div>
        </Card>
      </div>
    </section>
  )
}

export default RepositoryDetails