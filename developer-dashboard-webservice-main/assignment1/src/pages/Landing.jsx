import { useLanguage } from '../context/useLanguage'
import { useState, useEffect } from "react"
import { BarChart, Bar, Tooltip, ResponsiveContainer, Cell, XAxis } from "recharts"
import { setActiveUsername } from '../utils/activeUser'

const GITHUB_API_URL = 'https://api.github.com'
const POPULAR = ["torvalds", "gaearon", "addyosmani", "sindresorhus"]
const userCache = {}

async function apiFetch(url) {
  const token = import.meta.env.VITE_GITHUB_TOKEN
  const headers = token ? { Authorization: `Bearer ${token}` } : {}
  const res = await fetch(url, { headers })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}

async function fetchUserCached(username) {
  if (userCache[username]) return userCache[username]
  const data = await apiFetch(`${GITHUB_API_URL}/users/${username}`)
  userCache[username] = data
  return data
}

async function fetchTopDeveloper() {
  const data = await apiFetch(
    `${GITHUB_API_URL}/search/users?q=type:user+followers:>50000&sort=followers&order=desc&per_page=1`
  )
  const login = data.items?.[0]?.login
  if (!login) throw new Error('No user')
  const [user, repos] = await Promise.all([
    fetchUserCached(login),
    apiFetch(`${GITHUB_API_URL}/users/${login}/repos?per_page=100&sort=updated`),
  ])
  const stars = repos.reduce((s, r) => s + r.stargazers_count, 0)
  return { user, stars }
}

export default function Landing() {
  const { language } = useLanguage()
  const ar  = language === 'ar'
  const dir = ar ? 'rtl' : 'ltr'

  const [topDev, setTopDev]       = useState(null)
  const [topStars, setTopStars]   = useState(0)
  const [loadingTop, setLoadingTop] = useState(true)
  const [popular, setPopular]     = useState([])
  const [query, setQuery]         = useState('')

  /* top developer */
  useEffect(() => {
    let dead = false
    fetchTopDeveloper()
      .then(({ user, stars }) => { if (!dead) { setTopDev(user); setTopStars(stars) } })
      .catch(console.error)
      .finally(() => { if (!dead) setLoadingTop(false) })
    return () => { dead = true }
  }, [])

  /* popular list */
  useEffect(() => {
    let dead = false
    ;(async () => {
      const out = []
      for (const name of POPULAR) {
        try {
          out.push(await fetchUserCached(name))
        } catch (err) {
          console.error(err)
        }
      }
      if (!dead) setPopular(out)
    })()
    return () => { dead = true }
  }, [])

  function go(username) {
    const nextUsername = setActiveUsername(username)
    if (!nextUsername) return
    window.location.hash = `/dashboard?username=${nextUsername}`
  }

  const chartData = topDev ? [
    { label: ar ? 'متابعون' : 'Followers', val: topDev.followers,    fill: '#7c74ff' },
    { label: ar ? 'ريبوز'   : 'Repos',     val: topDev.public_repos, fill: '#3ed163' },
    { label: ar ? 'نجوم'    : 'Stars',     val: topStars,            fill: '#f0bd33' },
  ] : []

  return (
    <div className="landing-root" dir={dir}>

      {/* ════════════ HERO ════════════ */}
      <section className="landing-hero">

        {/* ── Left: text + search ── */}
        <div className="landing-left">
          <h1 className="landing-headline">
            <span className="landing-headline-light">
              {ar ? 'اكتشف' : 'Discover'}
            </span>
            <br />
            <span className="landing-headline-accent">
              {ar ? 'المطورين' : 'Developers'}
            </span>
          </h1>

          <p className="landing-sub">
            {ar
              ? 'احصل على إحصائيات وتفاصيل أي مطور من GitHub و Stack Overflow و Codeforces في مكان واحد.'
              : 'Get stats and insights for any developer from GitHub, Stack Overflow, and Codeforces — all in one place.'}
          </p>

          {/* Search */}
          <div className="landing-search">
            <input
              className="landing-search-input"
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && go(query)}
              placeholder={ar ? 'ادخل اسم مستخدم GitHub...' : 'Enter a GitHub username...'}
              autoComplete="off"
            />
            <button className="landing-search-btn primary-button" onClick={() => go(query)}>
              {ar ? 'بحث' : 'Search'}
            </button>
          </div>
        </div>

        {/* ── Right: top developer card ── */}
        <div className="landing-right">
          {loadingTop ? (
            <div className="landing-top-skeleton card">
              <div className="skeleton-avatar" />
              <div className="skeleton-lines">
                <div className="skeleton-line w60" />
                <div className="skeleton-line w40" />
              </div>
            </div>
          ) : topDev && (
            <div className="landing-top-card card">

              {/* badge */}
              <div className="landing-top-badge">
                🏆 {ar ? 'الأكثر متابعةً على GitHub' : '#1 Most Followed on GitHub'}
              </div>

              {/* profile row */}
              <a
                href={topDev.html_url}
                target="_blank"
                rel="noreferrer"
                className="landing-top-profile"
              >
                <img src={topDev.avatar_url} alt={topDev.login} className="landing-top-avatar" />
                <div className="landing-top-info">
                  <strong>{topDev.name || topDev.login}</strong>
                  <span>@{topDev.login}</span>
                  {topDev.bio && <em>{topDev.bio.length > 70 ? topDev.bio.slice(0, 70) + '…' : topDev.bio}</em>}
                </div>
                <svg className="landing-ext-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                  <polyline points="15 3 21 3 21 9"/>
                  <line x1="10" y1="14" x2="21" y2="3"/>
                </svg>
              </a>

              {/* stats row */}
              <div className="landing-top-stats">
                {[
                  { label: ar ? 'متابعون' : 'Followers', value: topDev.followers?.toLocaleString(), color: '#7c74ff' },
                  { label: ar ? 'ريبوز'   : 'Repos',     value: topDev.public_repos,                color: '#3ed163' },
                  { label: ar ? 'نجوم'    : 'Stars',     value: topStars.toLocaleString(),           color: '#f0bd33' },
                ].map(({ label, value, color }) => (
                  <div key={label} className="landing-stat-pill">
                    <strong style={{ color }}>{value}</strong>
                    <span>{label}</span>
                  </div>
                ))}
              </div>

              {/* chart */}
              <ResponsiveContainer width="100%" height={160}>
                <BarChart data={chartData} barCategoryGap="30%" margin={{ top: 8, right: 0, left: 0, bottom: 0 }}>
                  <XAxis dataKey="label" tick={{ fill: 'var(--muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ background: 'var(--panel)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }}
                    cursor={{ fill: 'var(--border)', opacity: 0.3 }}
                  />
                  <Bar dataKey="val" radius={[6, 6, 0, 0]}>
                    {chartData.map((d, i) => <Cell key={i} fill={d.fill} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </section>

      {popular.length > 0 && (
        <section className="landing-popular">
          <p className="landing-popular-label">
            {ar ? ' اشهر المطورين' : ' Popular Developers'}
          </p>
          <div className="landing-popular-grid">
            {popular.map(dev => (
              <button
                key={dev.login}
                className="landing-dev-chip card"
                onClick={() => go(dev.login)}
              >
                <img src={dev.avatar_url} alt={dev.login} />
                <div>
                  <strong>{dev.login}</strong>
                  <span>{dev.name}</span>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

    </div>
  )
}
