import { useMemo, useState } from 'react'
import Button from '../components/Button'
import Card from '../components/Card'
import Loader from '../components/Loader'
import {
  countRepositoryStars,
  getGithubRepositories,
  getGithubUser,
} from '../api/githubApi'
import {
  getStackOverflowUser,
  getStackOverflowUserAnswers,
  getStackOverflowUserQuestions,
} from '../api/stackApi'
import {
  getCodeforcesUser,
  getCodeforcesUserRating,
} from '../api/codeforcesApi'
import { useLanguage } from '../context/useLanguage'
import { formatCompactNumber } from '../utils/helpers'

const platforms = {
  github: {
    label: 'GitHub',
    description: 'Compare repositories, followers, stars and gists',
    inputLabel: 'GitHub username',
    placeholder: 'Enter GitHub username',
    defaults: ['torvalds', 'gaearon'],
  },
  stackoverflow: {
    label: 'Stack Overflow',
    description: 'Compare reputation, answers and questions',
    inputLabel: 'Stack Overflow user ID',
    placeholder: 'Enter Stack Overflow user ID',
    defaults: ['22656', '6309'],
  },
  codeforces: {
    label: 'Codeforces',
    description: 'Compare rating, rank and contest performance',
    inputLabel: 'Codeforces handle',
    placeholder: 'Enter Codeforces handle',
    defaults: ['tourist', 'Petr'],
  },
}

const platformOrder = ['github', 'codeforces', 'stackoverflow']

const metricLabels = {
  repositories: 'Repositories',
  followers: 'Followers',
  following: 'Following',
  publicGists: 'Public gists',
  totalStars: 'Total stars',
  reputation: 'Reputation',
  questions: 'Questions',
  answers: 'Answers',
  badges: 'Badges',
  rating: 'Rating',
  maxRating: 'Max rating',
  contests: 'Contests',
}

async function loadGithubDeveloper(handle) {
  const [user, repositories] = await Promise.all([
    getGithubUser(handle),
    getGithubRepositories(handle),
  ])
  const totalStars = countRepositoryStars(repositories)

  return {
    id: user.id,
    login: user.login,
    name: user.name || user.login,
    subtitle: user.bio || user.location || 'GitHub developer',
    avatar: user.avatar_url,
    metrics: {
      repositories: user.public_repos,
      followers: user.followers,
      following: user.following,
      publicGists: user.public_gists,
      totalStars,
    },
    score: user.public_repos * 3 + user.followers * 2 + totalStars * 2,
  }
}

async function loadStackOverflowDeveloper(userId) {
  const [userResponse, answers, questions] = await Promise.all([
    getStackOverflowUser(userId),
    getStackOverflowUserAnswers(userId),
    getStackOverflowUserQuestions(userId),
  ])
  const user = userResponse.items?.[0]

  if (!user) {
    throw new Error('StackOverflow user not found')
  }

  return {
    id: user.user_id,
    login: user.display_name,
    name: user.display_name,
    subtitle: 'Stack Overflow developer',
    avatar: user.profile_image,
    metrics: {
      reputation: user.reputation,
      answers: answers.total ?? 0,
      questions: questions.total ?? 0,
      badges:
        (user.badge_counts?.gold ?? 0) +
        (user.badge_counts?.silver ?? 0) +
        (user.badge_counts?.bronze ?? 0),
    },
    score: user.reputation + (answers.total ?? 0) * 20 + (questions.total ?? 0) * 10,
  }
}

async function loadCodeforcesDeveloper(handle) {
  const [userResponse, ratingResponse] = await Promise.all([
    getCodeforcesUser(handle),
    getCodeforcesUserRating(handle),
  ])
  const user = userResponse.result?.[0]

  if (!user) {
    throw new Error('Codeforces user not found')
  }

  return {
    id: user.handle,
    login: user.handle,
    name: user.handle,
    subtitle: user.rank || 'Codeforces developer',
    avatar: user.avatar,
    metrics: {
      rating: user.rating ?? 0,
      maxRating: user.maxRating ?? 0,
      contests: ratingResponse.result?.length ?? 0,
    },
    score: (user.rating ?? 0) * 2 + (user.maxRating ?? 0) + (ratingResponse.result?.length ?? 0) * 15,
  }
}

const platformLoaders = {
  github: loadGithubDeveloper,
  stackoverflow: loadStackOverflowDeveloper,
  codeforces: loadCodeforcesDeveloper,
}

const platformMetrics = {
  github: ['repositories', 'followers', 'following', 'publicGists', 'totalStars'],
  stackoverflow: ['reputation', 'answers', 'questions', 'badges'],
  codeforces: ['rating', 'maxRating', 'contests'],
}

function getCompareInitialHandles() {
  const [, queryString = ''] = window.location.hash.split('?')
  const params = new URLSearchParams(queryString)
  const first = params.get('first') || platforms.github.defaults[0]
  return {
    first,
    second: '',
  }
}

function Compare() {
  const { t } = useLanguage()
  const [platform, setPlatform] = useState('github')
  const [isPlatformOpen, setIsPlatformOpen] = useState(false)
  const [platformSearch, setPlatformSearch] = useState('')
  const [handles, setHandles] = useState(getCompareInitialHandles)
  const [developers, setDevelopers] = useState([])
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  function handlePlatformChange(nextPlatform) {
    const defaults = platforms[nextPlatform].defaults

    setPlatform(nextPlatform)
    setIsPlatformOpen(false)
    setPlatformSearch('')
    setHandles({
      first: defaults[0],
      second: defaults[1],
    })
    setDevelopers([])
    setError('')
    setStatus('idle')
  }

  function updateHandle(side, value) {
    setHandles((current) => ({ ...current, [side]: value }))
    setDevelopers([])
    setError('')
    setStatus('idle')
  }

  async function handleCompare(event) {
    event.preventDefault()
    setStatus('loading')
    setError('')
    setDevelopers([])

    try {
      const loader = platformLoaders[platform]
      const firstHandle = handles.first.trim()
      const secondHandle = handles.second.trim()
      const firstResult = await loader(firstHandle).catch((loadError) => {
        throw new Error(`${t.compare.developerOne} not found: ${firstHandle || '-'}`, {
          cause: loadError,
        })
      })
      const secondResult = await loader(secondHandle).catch((loadError) => {
        throw new Error(`${t.compare.developerTwo} not found: ${secondHandle || '-'}`, {
          cause: loadError,
        })
      })

      setDevelopers([firstResult, secondResult])
      setStatus('success')
    } catch (loadError) {
      setDevelopers([])
      setError(loadError.message || t.common.error)
      setStatus('error')
    }
  }

  const winner = useMemo(() => {
    if (developers.length !== 2) {
      return null
    }

    return developers[0].score >= developers[1].score ? developers[0] : developers[1]
  }, [developers])

  const selectedPlatform = platforms[platform]
  const metrics = platformMetrics[platform]
  const filteredPlatforms = platformOrder.filter((key) => {
    const item = platforms[key]
    const term = platformSearch.trim().toLowerCase()

    return (
      item.label.toLowerCase().includes(term) ||
      item.description.toLowerCase().includes(term)
    )
  })

  return (
    <section className="dashboard-page compare-page">
      <div className="page-header">
        <div>
          <h1>{t.pages.compare}</h1>
          <p>{selectedPlatform.description}</p>
        </div>
      </div>

      <Card className={`platform-select-card ${isPlatformOpen ? 'menu-open' : ''}`}>
        <div>
          <h2>Select Platform</h2>
          <p>Choose the platform you want to compare developers on</p>
        </div>
        <div className="platform-dropdown">
          <button
            type="button"
            className="platform-trigger"
            onClick={() => setIsPlatformOpen((current) => !current)}
          >
            <PlatformIcon type={platform} />
            <span>{selectedPlatform.label}</span>
            <ChevronIcon />
          </button>
          {isPlatformOpen && (
            <div className="platform-menu">
              <label className="platform-search">
                <SearchIcon />
                <input
                  autoFocus
                  placeholder="Search platform..."
                  value={platformSearch}
                  onChange={(event) => setPlatformSearch(event.target.value)}
                />
              </label>
              <div className="platform-options">
                {filteredPlatforms.map((key) => {
                  const item = platforms[key]

                  return (
                    <button
                      type="button"
                      className={key === platform ? 'selected' : ''}
                      onClick={() => handlePlatformChange(key)}
                      key={key}
                    >
                      <span className="check-mark">{key === platform && <CheckIcon />}</span>
                      <PlatformIcon type={key} />
                      <span>
                        <b>{item.label}</b>
                        <small>{item.description}</small>
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}
        </div>
        <p>{selectedPlatform.description}</p>
      </Card>

      <form className="compare-entry-form" onSubmit={handleCompare}>
        <div className="developer-input-grid">
          <DeveloperFields
            label={t.compare.developerOne}
            number="1"
            value={handles.first}
            onChange={(value) => updateHandle('first', value)}
            platform={selectedPlatform}
          />
          <DeveloperFields
            label={t.compare.developerTwo}
            number="2"
            value={handles.second}
            onChange={(value) => updateHandle('second', value)}
            platform={selectedPlatform}
          />
        </div>
        <Button className="compare-submit-button" type="submit">
          {t.compare.compareButton}
        </Button>
      </form>

      {status === 'loading' && <Loader />}
      {status === 'error' && (
        <Card className="empty-state-card">
          <h2>{error}</h2>
          <p>Check the selected platform and try another username or ID.</p>
        </Card>
      )}

      {developers.length === 2 && (
        <>
          <div className="compare-profile-grid">
            {developers.map((developer) => (
              <Card className="developer-compare-card" key={developer.id}>
                {developer.avatar ? <img src={developer.avatar} alt="" /> : <div className="avatar-fallback" />}
                <div>
                  <h2>{developer.login}</h2>
                  <p>{developer.subtitle}</p>
                </div>
                {winner?.id === developer.id && <strong>{t.compare.winner}</strong>}
              </Card>
            ))}
          </div>

          <Card className="compare-table-card">
            <h2>{t.compare.statistics}</h2>
            <div className="comparison-table">
              <div className="comparison-row header">
                <span>Metric</span>
                <b>{developers[0].login}</b>
                <b>{developers[1].login}</b>
              </div>
              {metrics.map((metric) => (
                <div className="comparison-row" key={metric}>
                  <span>{metricLabels[metric]}</span>
                  <b>{formatMetric(developers[0].metrics[metric])}</b>
                  <b>{formatMetric(developers[1].metrics[metric])}</b>
                </div>
              ))}
            </div>
          </Card>

          <Card className="activity-chart-card">
            <h2>{t.compare.activity}</h2>
            <ActivityComparisonChart
              developers={developers}
              metrics={metrics.slice(0, 4)}
            />
          </Card>

          <Card className="winner-card">
            <TrophyIcon />
            <h2>{t.compare.winner}</h2>
            <div className="winner-profile">
              {winner.avatar ? <img src={winner.avatar} alt="" /> : <div className="avatar-fallback" />}
              <p>
                <b>{winner.login}</b> {t.compare.winnerText}
              </p>
            </div>
          </Card>
        </>
      )}
    </section>
  )
}

function SearchIcon() {
  return (
    <svg className="menu-small-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M10.8 4a6.8 6.8 0 0 1 5.4 10.9l3 3-1.3 1.3-3-3A6.8 6.8 0 1 1 10.8 4Zm0 1.8a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z" />
    </svg>
  )
}

function ChevronIcon() {
  return (
    <svg className="menu-small-icon chevron-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m7.4 9.2 4.6 4.6 4.6-4.6 1.2 1.2-5.8 5.8-5.8-5.8 1.2-1.2Z" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg className="menu-small-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m9.3 16.2-4-4 1.3-1.3 2.7 2.7 8.1-8.1 1.3 1.3-9.4 9.4Z" />
    </svg>
  )
}

function TrophyIcon() {
  return (
    <svg className="winner-trophy" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 4h8v3a4 4 0 0 1-8 0V4Z" />
      <path d="M8 5H4v2a4 4 0 0 0 4 4" />
      <path d="M16 5h4v2a4 4 0 0 1-4 4" />
      <path d="M12 11v5" />
      <path d="M9 20h6" />
      <path d="M10 16h4l1 4H9l1-4Z" />
    </svg>
  )
}

function PlatformIcon({ type }) {
  if (type === 'github') {
    return (
      <svg className="platform-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.8c-5 0-9 4-9 9 0 4 2.6 7.4 6.2 8.6.5.1.7-.2.7-.5v-1.8c-2.5.6-3-1.1-3-1.1-.4-1-.9-1.3-.9-1.3-.8-.5.1-.5.1-.5.8.1 1.3.9 1.3.9.8 1.3 2 1 2.5.8.1-.6.3-1 .5-1.2-2-.2-4.1-1-4.1-4.4 0-1 .3-1.8.9-2.4-.1-.2-.4-1.1.1-2.4 0 0 .7-.2 2.5.9.7-.2 1.5-.3 2.2-.3.8 0 1.5.1 2.2.3 1.7-1.1 2.5-.9 2.5-.9.5 1.3.2 2.2.1 2.4.6.6.9 1.4.9 2.4 0 3.4-2.1 4.1-4.1 4.4.3.3.6.8.6 1.6v2.4c0 .3.2.6.7.5A9 9 0 0 0 21 11.8c0-5-4-9-9-9Z" />
      </svg>
    )
  }

  if (type === 'codeforces') {
    return (
      <svg className="platform-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="m8.8 7-5 5 5 5 1.4-1.4L6.6 12l3.6-3.6L8.8 7Zm6.4 0-1.4 1.4 3.6 3.6-3.6 3.6 1.4 1.4 5-5-5-5Zm-2.1-.4-3.9 11 1.9.7 3.9-11-1.9-.7Z" />
      </svg>
    )
  }

  return (
    <svg className="platform-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 16.4 12 20l7-3.6v2.2L12 22 5 18.6v-2.2Zm0-4.2 7 3.6 7-3.6v2.2L12 18l-7-3.6v-2.2ZM12 2l7 3.6v4.8L12 14 5 10.4V5.6L12 2Zm0 2.2L7 6.8v2.4l5 2.6 5-2.6V6.8l-5-2.6Z" />
    </svg>
  )
}

function DeveloperFields({ label, number, value, onChange, platform }) {
  return (
    <Card className="developer-input-card">
      <fieldset>
        <legend>
          <span>{number}</span>
          {label}
        </legend>
        <label>
          <span>{platform.inputLabel}</span>
          <input
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder={platform.placeholder}
            required
          />
        </label>
      </fieldset>
    </Card>
  )
}

function formatMetric(value) {
  if (value === undefined || value === null || value === '') {
    return '-'
  }

  if (typeof value === 'number') {
    return formatCompactNumber(value)
  }

  return value
}

function ActivityComparisonChart({ developers, metrics }) {
  const [selectedMetric, setSelectedMetric] = useState(metrics[0])
  const width = 920
  const height = 320
  const padding = {
    top: 16,
    right: 32,
    bottom: 66,
    left: 64,
  }
  const chartWidth = width - padding.left - padding.right
  const chartHeight = height - padding.top - padding.bottom
  const maxValue = Math.max(
    1,
    ...metrics.flatMap((metric) => developers.map((developer) => developer.metrics[metric] || 0)),
  )
  const axisMax = getNiceAxisMax(maxValue)
  const ticks = getAxisTicks(axisMax)
  const groupWidth = chartWidth / metrics.length
  const barWidth = Math.min(76, groupWidth * 0.28)
  const gap = Math.min(18, groupWidth * 0.08)

  function getY(value) {
    return padding.top + chartHeight - ((value || 0) / axisMax) * chartHeight
  }

  const selectedIndex = metrics.indexOf(selectedMetric)
  const selectedX =
    selectedIndex >= 0
      ? padding.left + selectedIndex * groupWidth + groupWidth / 2
      : null

  return (
    <div className="svg-chart-wrap">
      <svg className="svg-chart" viewBox={`0 0 ${width} ${height}`} role="img">
        <line
          className="axis-line"
          x1={padding.left}
          y1={padding.top}
          x2={padding.left}
          y2={padding.top + chartHeight}
        />
        <line
          className="axis-line"
          x1={padding.left}
          y1={padding.top + chartHeight}
          x2={padding.left + chartWidth}
          y2={padding.top + chartHeight}
        />

        {ticks.map((tick) => {
          const y = getY(tick)

          return (
            <g key={tick}>
              <line
                className="tick-line"
                x1={padding.left - 6}
                y1={y}
                x2={padding.left}
                y2={y}
              />
              <text className="tick-label" x={padding.left - 12} y={y + 5} textAnchor="end">
                {formatMetric(tick)}
              </text>
            </g>
          )
        })}

        {metrics.map((metric, metricIndex) => {
          const groupX = padding.left + metricIndex * groupWidth + groupWidth / 2
          const isSelected = selectedMetric === metric

          return (
            <g
              className={isSelected ? 'chart-group selected' : 'chart-group'}
              onMouseEnter={() => setSelectedMetric(metric)}
              onFocus={() => setSelectedMetric(metric)}
              tabIndex="0"
              key={metric}
            >
              <rect
                className="chart-hit-area"
                x={groupX - groupWidth / 2 + 6}
                y={padding.top}
                width={groupWidth - 12}
                height={chartHeight + 44}
                rx="6"
              />
              {isSelected && (
                <rect
                  className="chart-highlight"
                  x={groupX - groupWidth / 2 + 10}
                  y={padding.top}
                  width={groupWidth - 20}
                  height={chartHeight}
                  rx="4"
                />
              )}
              {developers.map((developer, developerIndex) => {
                const value = developer.metrics[metric] || 0
                const barHeight = padding.top + chartHeight - getY(value)
                const x =
                  groupX -
                  barWidth -
                  gap / 2 +
                  developerIndex * (barWidth + gap)
                const y = getY(value)

                return (
                  <rect
                    className={developerIndex === 0 ? 'chart-bar first' : 'chart-bar second'}
                    x={x}
                    y={y}
                    width={barWidth}
                    height={Math.max(barHeight, value > 0 ? 4 : 0)}
                    rx="5"
                    key={developer.id}
                  />
                )
              })}
              <text
                className="category-label"
                x={groupX}
                y={padding.top + chartHeight + 28}
                textAnchor="middle"
              >
                {metricLabels[metric]}
              </text>
            </g>
          )
        })}

        {selectedMetric && selectedX !== null && (
          <g className="chart-tooltip">
            <rect x={selectedX + 12} y={108} width="178" height="92" rx="8" />
            <text className="tooltip-title" x={selectedX + 26} y={136}>
              {metricLabels[selectedMetric]}
            </text>
            <text className="first" x={selectedX + 26} y={164}>
              {developers[0].login}: {formatMetric(developers[0].metrics[selectedMetric])}
            </text>
            <text className="second" x={selectedX + 26} y={188}>
              {developers[1].login}: {formatMetric(developers[1].metrics[selectedMetric])}
            </text>
          </g>
        )}
      </svg>
      <div className="chart-legend">
        <span className="first">{developers[0].login}</span>
        <span className="second">{developers[1].login}</span>
      </div>
    </div>
  )
}

function getNiceAxisMax(value) {
  const exponent = Math.floor(Math.log10(value))
  const magnitude = 10 ** exponent
  const normalized = value / magnitude
  const niceNormalized = normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10

  return niceNormalized * magnitude
}

function getAxisTicks(max) {
  const step = max / 4
  return [0, step, step * 2, step * 3, max]
}

export default Compare