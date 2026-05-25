export function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

export function normalizeHashPath(path) {
  return path.startsWith('/') ? path : `/${path}`
}
export function calculateLanguages(repos) {
  const languages = {}
  repos.forEach((repo) => {
    if (repo.language) {
      languages[repo.language] = (languages[repo.language] || 0) + 1
    }
  })
  return languages
}

export function calculateTotalStars(repos) {
  return repos.reduce((sum, repo) => sum + repo.stargazers_count, 0)
}

export function getTimeAgo(dateString) {
  const diffDays = Math.floor(
    (new Date() - new Date(dateString)) / (1000 * 60 * 60 * 24)
  )
  if (diffDays === 0) return 'today'
  if (diffDays === 1) return 'yesterday'
  if (diffDays < 7) return `${diffDays} days ago`
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`
  return `${Math.floor(diffDays / 365)} years ago`
}

export function formatCompactNumber(value = 0) {
  return new Intl.NumberFormat('en', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value)
}
