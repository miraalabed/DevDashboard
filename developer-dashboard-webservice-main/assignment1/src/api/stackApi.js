const STACK_API_URL = 'https://api.stackexchange.com/2.3'

export async function getStackOverflowUser(userId) {
  const params = new URLSearchParams({
    site: 'stackoverflow',
  })

  const response = await fetch(`${STACK_API_URL}/users/${userId}?${params}`)

  if (!response.ok) {
    throw new Error('Failed to fetch StackOverflow user')
  }

  return response.json()
}

export async function getStackOverflowUserAnswers(userId) {
  const params = new URLSearchParams({
    site: 'stackoverflow',
    filter: 'total',
  })

  const response = await fetch(`${STACK_API_URL}/users/${userId}/answers?${params}`)

  if (!response.ok) {
    throw new Error('Failed to fetch StackOverflow answers')
  }

  return response.json()
}

export async function getStackOverflowUserQuestions(userId) {
  const params = new URLSearchParams({
    site: 'stackoverflow',
    filter: 'total',
  })

  const response = await fetch(`${STACK_API_URL}/users/${userId}/questions?${params}`)

  if (!response.ok) {
    throw new Error('Failed to fetch StackOverflow questions')
  }

  return response.json()
}
