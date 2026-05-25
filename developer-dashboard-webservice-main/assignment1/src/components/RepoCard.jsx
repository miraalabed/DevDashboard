import { formatDate } from '../utils/formatDate'
import { formatCompactNumber } from '../utils/helpers'

function RepoCard({ repo, actionLabel }) {
  const owner = repo.owner?.login || 'octocat'
  const currentQuery = window.location.hash.split('?')[1] || ''
  const backParams = new URLSearchParams(currentQuery)
  const detailsParams = new URLSearchParams({
    owner,
    repo: repo.name,
  })

  if (backParams.get('username')) {
    detailsParams.set('backUsername', backParams.get('username'))
  }

  if (backParams.get('search')) {
    detailsParams.set('backSearch', backParams.get('search'))
  }

  if (backParams.get('tab')) {
    detailsParams.set('backTab', backParams.get('tab'))
  }

  const detailsHref = `#/repository-details?${detailsParams.toString()}`

  return (
    <article className="repo-card">
      <div>
        <h3>{repo.name}</h3>
        <span>{repo.private ? 'private' : 'public'}</span>
      </div>
      <p>{repo.description || 'No description'}</p>
      <ul className="repo-meta-list">
        {repo.language && <li>{repo.language}</li>}
        <li>Stars {formatCompactNumber(repo.stars || 0)}</li>
        <li>Forks {formatCompactNumber(repo.forks || 0)}</li>
      </ul>
      <footer>
        <span>Updated {formatDate(repo.updated_at)}</span>
        <a href={detailsHref}>{actionLabel || 'Show details'}</a>
      </footer>
    </article>
  )
}

export default RepoCard
