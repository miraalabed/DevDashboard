import { useEffect, useState } from 'react'
import { getGithubUserEvents } from '../api/githubApi'
import { useLanguage } from '../context/useLanguage'
import { getActiveUsername, setActiveUsername } from '../utils/activeUser'

function getActivityUsername() {
  const username = getActiveUsername('torvalds')
  if (username) setActiveUsername(username)
  return username
}

function Activity() {
  const { t, language } = useLanguage()
  const labels = t.activity ?? (language === 'ar'
    ? {
        title: 'النشاط',
        empty: 'لا يوجد نشاط حاليا',
        error: 'تعذر تحميل النشاط الآن.',
        actorAlt: 'مستخدم GitHub',
        unknownRepo: 'مستودع غير معروف',
      }
    : {
        title: 'Activity',
        empty: 'No activity found',
        error: 'Unable to load activity right now.',
        actorAlt: 'GitHub user',
        unknownRepo: 'Unknown repository',
      })
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [username, setUsername] = useState(getActivityUsername)

  useEffect(() => {
    function handleHashChange() {
      setLoading(true)
      setUsername(getActivityUsername())
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    let ignore = false

    async function loadEvents() {
      try {
        const data = await getGithubUserEvents(username)
        if (!ignore) {
          setEvents(data)
          setError('')
        }
      } catch (err) {
        console.error(err)
        if (!ignore) {
          setEvents([])
          setError(labels.error)
        }
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    loadEvents()

    return () => {
      ignore = true
    }
  }, [username, labels.error])

  if (loading) {
    return (
      <div style={{ padding: '40px', color: 'var(--text)' }}>
        <p>{t.common.loading}</p>
      </div>
    )
  }

  if (error || events.length === 0) {
    return (
      <div style={{ padding: '40px', color: 'var(--text)' }}>
        <h1 style={{ fontSize: '32px', marginBottom: '24px' }}>
          {labels.title}
        </h1>
        <p style={{ color: 'var(--muted)', fontSize: '20px', marginTop: '40px' }}>
          {error || labels.empty}
        </p>
      </div>
    )
  }

  return (
    <div style={{ padding: '40px', color: 'var(--text)' }}>
      <h1 style={{ fontSize: '32px', marginBottom: '24px' }}>
        {labels.title}
      </h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
        {events.map((event) => (
          <div
            key={event.id}
            style={{
              background: 'var(--panel)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <img
              src={event.actor?.avatar_url}
              alt={event.actor?.login || labels.actorAlt}
              style={{ width: '55px', height: '55px', borderRadius: '50%', border: '2px solid var(--border)' }}
            />
            <p style={{ fontWeight: 'bold', fontSize: '20px', color: 'var(--text)' }}>
              {event.type.replace('Event', '')}
            </p>
            <p style={{ fontSize: '15px', color: 'var(--muted)', wordBreak: 'break-word' }}>
              {event.repo?.name || labels.unknownRepo}
            </p>
            <p style={{ fontSize: '13px', color: 'var(--muted)', marginTop: 'auto' }}>
              {new Date(event.created_at).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Activity
