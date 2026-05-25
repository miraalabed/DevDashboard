const GITHUB_API_URL = 'https://api.github.com'

function getHeaders() {
  const token = import.meta.env.VITE_GITHUB_TOKEN

  return token
    ? { Authorization: `Bearer ${token}` }
    : {}
}

export async function getGithubUser(username) {
  const response = await fetch(`${GITHUB_API_URL}/users/${username}`, {
    headers: getHeaders(),
  })

  if (!response.ok) {
    throw new Error('Failed to fetch GitHub user')
  }

  return response.json()
}

export async function getGithubRepositories(username) {
  const params = new URLSearchParams({
    per_page: '100',
    sort: 'updated',
  })

  const response = await fetch(`${GITHUB_API_URL}/users/${username}/repos?${params}`, {
    headers: getHeaders(),
  })

  if (!response.ok) {
    throw new Error('Failed to fetch GitHub repositories')
  }

  return response.json()
}

export async function getGithubUserRepos(username) {
  return getGithubRepositories(username)
}

export async function getGithubRepository(owner, repo) {
  const response = await fetch(`${GITHUB_API_URL}/repos/${owner}/${repo}`, {
    headers: getHeaders(),
  })

  if (!response.ok) {
    throw new Error('Failed to fetch GitHub repository')
  }

  return response.json()
}

export async function getRepoContributors(owner, repo) {
  const response = await fetch(
    `${GITHUB_API_URL}/repos/${owner}/${repo}/contributors?per_page=10`,
    {
      headers: getHeaders(),
    }
  )

  if (!response.ok) {
    throw new Error('Failed to fetch contributors')
  }

  return response.json()
}

export async function getGithubRepositoryContributors(owner, repo) {
  return getRepoContributors(owner, repo)
}

export function countRepositoryStars(repositories = []) {
  return repositories.reduce((total, repo) => total + repo.stargazers_count, 0)
}

export async function getGithubUserEvents(username) {
  const response = await fetch(
    `${GITHUB_API_URL}/users/${username}/events/public?per_page=10`,
    { headers: getHeaders() }
  )
  if (!response.ok) {
    throw new Error('Failed to fetch user events')
  }
  return response.json()
}
