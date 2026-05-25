export function calculateScore({ repositories = 0, followers = 0, stars = 0 } = {}) {
  return Math.round(repositories * 1.5 + followers * 0.8 + stars * 0.4)
}
