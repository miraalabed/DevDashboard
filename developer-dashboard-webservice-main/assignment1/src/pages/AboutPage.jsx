import { useEffect, useState } from 'react'
import { useLanguage } from '../context/useLanguage'

const TEAM = [
  { name: 'Mira Alabed', github: 'miraalabed', url: 'https://github.com/miraalabed' },
  { name: 'Aya Assi', github: 'Aya31-assi', url: 'https://github.com/Aya31-assi' },
  { name: 'Maryam Abualia', github: 'Maryam13964', url: 'https://github.com/Maryam13964' },
]

const APIS = [
  {
    code: 'GH',
    name: 'GitHub API',
    desc: 'User profiles, repositories, stars, forks, contributors, and public activity events.',
    url: 'https://docs.github.com/en/rest',
  },
  {
    code: 'SE',
    name: 'StackExchange API',
    desc: 'Stack Overflow reputation, questions, answers, and badge breakdowns.',
    url: 'https://api.stackexchange.com/docs',
  },
  {
    code: 'CF',
    name: 'Codeforces API',
    desc: 'Competitive programming rating, max rating, rank, and contest participation history.',
    url: 'https://codeforces.com/apiHelp',
  },
  {
    code: 'NW',
    name: 'NewsAPI',
    desc: 'Latest programming and developer news filtered by coding-related keywords.',
    url: 'https://newsapi.org/docs',
  },
]

const FEATURES = [
  {
    code: '01',
    title: 'Developer Analytics',
    desc: 'GitHub stats, repositories, stars, followers, language charts, and a calculated developer score.',
  },
  {
    code: '02',
    title: 'Developer Comparison',
    desc: 'Compare two developers across GitHub, Stack Overflow, and Codeforces with visual score summaries.',
  },
  {
    code: '03',
    title: 'Repository Explorer',
    desc: 'Search any GitHub username and browse repositories sorted by recency, stars, or forks.',
  },
  {
    code: '04',
    title: 'Multi-Platform Support',
    desc: 'Aggregate data from multiple developer platforms into one complete profile view.',
  },
  {
    code: '05',
    title: 'Developer News Feed',
    desc: 'Read programming news with infinite scroll and live search focused on coding and open source.',
  },
  {
    code: '06',
    title: 'Theme and Language',
    desc: 'Switch between dark and light mode, plus English and Arabic with RTL layout support.',
  },
]

function MemberCard({ member }) {
  const [avatar, setAvatar] = useState(`https://github.com/${member.github}.png`)

  useEffect(() => {
    let ignore = false

    async function loadAvatar() {
      try {
        const response = await fetch(`https://api.github.com/users/${member.github}`)
        const data = await response.json()
        if (!ignore && data.avatar_url) setAvatar(data.avatar_url)
      } catch {
        // The github.com avatar URL above is already a good fallback.
      }
    }

    loadAvatar()

    return () => {
      ignore = true
    }
  }, [member.github])

  return (
    <a className="about-member-card" href={member.url} target="_blank" rel="noreferrer">
      <img src={avatar} alt={member.name} />
      <div>
        <h3>{member.name}</h3>
        <p>@{member.github}</p>
      </div>
      <span>
        <GithubIcon />
        GitHub
      </span>
    </a>
  )
}

function AboutPage() {
  const { t } = useLanguage()

  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-hero-copy">
          <p className="about-eyebrow">Developer intelligence workspace</p>
          <h1>{t.aboutPage.title}</h1>
          <p>{t.aboutPage.subtitle}</p>
          <div className="about-hero-actions">
            <a href="#/dashboard" className="primary-button link-button">{t.aboutPage.getStarted}</a>
            <a href="#/compare" className="ghost-button link-button">{t.nav.compare}</a>
          </div>
        </div>

        <div className="about-summary-panel" aria-label="Project summary">
          <div>
            <strong>4</strong>
            <span>Public APIs</span>
          </div>
          <div>
            <strong>6</strong>
            <span>Core features</span>
          </div>
          <div>
            <strong>3</strong>
            <span>Team members</span>
          </div>
        </div>
      </section>

      <section className="about-section">
        <SectionHeading title={t.aboutPage.featuresTitle} />
        <div className="about-card-grid">
          {FEATURES.map((feature) => (
            <article className="about-feature-card" key={feature.title}>
              <span>{feature.code}</span>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section">
        <SectionHeading title={t.aboutPage.apisTitle} />
        <div className="about-api-grid">
          {APIS.map((api) => (
            <article className="about-api-card" key={api.name}>
              <span>{api.code}</span>
              <div>
                <h3>{api.name}</h3>
                <p>{api.desc}</p>
                <a href={api.url} target="_blank" rel="noreferrer">
                  {t.aboutPage.viewDocs}
                  <ExternalIcon />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section">
        <SectionHeading title={t.aboutPage.teamTitle} />
        <div className="about-team-grid">
          {TEAM.map((member) => (
            <MemberCard key={member.github} member={member} />
          ))}
        </div>
      </section>

      <section className="about-cta">
        <div>
          <h2>{t.aboutPage.ctaTitle}</h2>
          <p>{t.aboutPage.ctaDesc}</p>
        </div>
        <a href="#/dashboard" className="primary-button link-button">{t.aboutPage.getStarted}</a>
      </section>
    </main>
  )
}

function SectionHeading({ title }) {
  return (
    <div className="about-section-heading">
      <h2>{title}</h2>
    </div>
  )
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.8c-5 0-9 4-9 9 0 4 2.6 7.4 6.2 8.6.5.1.7-.2.7-.5v-1.8c-2.5.6-3-1.1-3-1.1-.4-1-.9-1.3-.9-1.3-.8-.5.1-.5.1-.5.8.1 1.3.9 1.3.9.8 1.3 2 1 2.5.8.1-.6.3-1 .5-1.2-2-.2-4.1-1-4.1-4.4 0-1 .3-1.8.9-2.4-.1-.2-.4-1.1.1-2.4 0 0 .7-.2 2.5.9.7-.2 1.5-.3 2.2-.3.8 0 1.5.1 2.2.3 1.7-1.1 2.5-.9 2.5-.9.5 1.3.2 2.2.1 2.4.6.6.9 1.4.9 2.4 0 3.4-2.1 4.1-4.1 4.4.3.3.6.8.6 1.6v2.4c0 .3.2.6.7.5A9 9 0 0 0 21 11.8c0-5-4-9-9-9Z" />
    </svg>
  )
}

function ExternalIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14 4h6v6" />
      <path d="M10 14 20 4" />
      <path d="M20 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h5" />
    </svg>
  )
}

export default AboutPage
