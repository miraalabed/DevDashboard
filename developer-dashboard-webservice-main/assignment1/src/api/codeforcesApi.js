const CODEFORCES_API_URL = 'https://codeforces.com/api'

export async function getCodeforcesUser(handle) {
  const response = await fetch(`${CODEFORCES_API_URL}/user.info?handles=${handle}`)

  if (!response.ok) {
    throw new Error('Failed to fetch Codeforces user')
  }

  return response.json()
}

export async function getCodeforcesUserRating(handle) {
  const response = await fetch(`${CODEFORCES_API_URL}/user.rating?handle=${handle}`)

  if (!response.ok) {
    throw new Error('Failed to fetch Codeforces rating history')
  }

  return response.json()
}
