import { useEffect, useMemo, useRef, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '../context/useLanguage'

const PAGE_SIZE = 10

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      delay: i * 0.07,
      ease: 'easeOut',
    },
  }),
  exit: {
    opacity: 0,
    y: -12,
    transition: { duration: 0.2 },
  },
}

const featuredVariant = {
  hidden: { opacity: 0, scale: 0.97 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.55, ease: 'easeOut' },
  },
}

function News() {
  const { t } = useLanguage()

  const [allNews, setAllNews] = useState([])

  const [search, setSearch] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)

  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [page, setPage] = useState(1)

  const inputRef = useRef(null)
  const loaderRef = useRef(null)

  const filteredNews = useMemo(() => {
    if (!search.trim()) return allNews

    return allNews.filter((item) =>
      item.title?.toLowerCase().includes(search.toLowerCase())
    )
  }, [allNews, search])

  const visibleNews = useMemo(
    () => filteredNews.slice(0, page * PAGE_SIZE),
    [filteredNews, page],
  )
  const hasMore = visibleNews.length < filteredNews.length

  // FETCH NEWS
  useEffect(() => {
    async function fetchNews() {
      try {
        setLoading(true)

        const keywords = [
          'programming',
          'software developer',
          'open source',
          'GitHub',
          'coding',
          'JavaScript',
          'Python',
          'AI developer',
          'API',
          'web development',
        ].join(' OR ')

        const res = await fetch(
          `https://newsapi.org/v2/everything?q=${encodeURIComponent(keywords)}&language=en&sortBy=publishedAt&pageSize=100&apiKey=aa13d059919e42beb8ff65a1fb743928`
        )

        const data = await res.json()
        const articles = data.articles || []

        setAllNews(articles)
      } catch (err) {
        console.log(err)
      } finally {
        setLoading(false)
      }
    }

    fetchNews()
  }, [])

  // LOAD MORE
  const loadMore = useCallback(() => {
    if (loadingMore || !hasMore) return

    setLoadingMore(true)

    setTimeout(() => {
      const nextPage = page + 1

      setPage(nextPage)
      setLoadingMore(false)
    }, 600)
  }, [loadingMore, hasMore, page])

  // INFINITE SCROLL
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) loadMore()
      },
      { threshold: 0.1 }
    )

    const el = loaderRef.current
    if (el) observer.observe(el)

    return () => {
      if (el) observer.unobserve(el)
    }
  }, [loadMore])

  // SEARCH FOCUS
  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 80)
    }
  }, [searchOpen])

  function handleSearchToggle() {
    setSearchOpen((current) => {
      if (current) {
        setSearch('')
        setPage(1)
      }
      return !current
    })
  }

  function handleSearchChange(e) {
    setSearch(e.target.value)
    setPage(1)
  }

  if (loading) {
    return (
      <motion.div
        className="news-loading"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {t.news.loading}
      </motion.div>
    )
  }

  const featured = visibleNews[0]
  const others = visibleNews.slice(1)

  return (
    <div className="news-page">

      {/* HEADER */}
      <motion.div
        className="news-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="news-title-row">
          <h1>{t.news.title}</h1>

          <motion.button
            className={`news-search-toggle ${searchOpen ? 'active' : ''}`}
            onClick={handleSearchToggle}
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.1 }}
          >
            {searchOpen ? '✕' : '🔎︎'}
          </motion.button>
        </div>

        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              style={{ overflow: 'hidden' }}
            >
              <motion.input
                ref={inputRef}
                type="text"
                placeholder={t.news.searchPlaceholder}
                value={search}
                onChange={handleSearchChange}
                className="news-search-input"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* FEATURED */}
      <AnimatePresence mode="wait">
        {featured && (
          <motion.div
            key={featured.url}
            className="featured-news"
            variants={featuredVariant}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, scale: 0.95 }}
            whileHover={{ scale: 1.01 }}
          >
            {featured.urlToImage ? (
              <motion.img src={featured.urlToImage} alt={featured.title} />
            ) : (
              <div className="news-card-img-placeholder">🔗</div>
            )}

            <div className="featured-content">
              <span className="featured-badge">{t.news.featured}</span>
              <h2>{featured.title}</h2>
              <p>{featured.description?.slice(0, 180)}</p>
              <a href={featured.url} target="_blank" rel="noreferrer">
                Read more →
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LIST LABEL */}
      <motion.div className="news-section-label">
        {t.news.latest}
      </motion.div>

      {/* GRID */}
      <div className="news-grid">
        {others.map((item, index) => (
          <motion.a
            key={item.url || index}
            href={item.url}
            target="_blank"
            rel="noreferrer"
            className="news-card"
            variants={fadeUp}
            custom={index}
            initial="hidden"
            animate="visible"
            exit="exit"
            whileHover={{ y: -6 }}
          >
            {item.urlToImage ? (
              <img src={item.urlToImage} alt={item.title} />
            ) : (
              <div className="news-card-img-placeholder">🔗</div>
            )}

            <div className="news-card-body">
              <h3>{item.title}</h3>
              <p>{item.description?.slice(0, 100)}</p>
            </div>
          </motion.a>
        ))}
      </div>

      {/* LOADER */}
      <div ref={loaderRef} style={{ height: 40 }} />

      {loadingMore && (
        <motion.div className="news-load-more">
          {t.news.loadingMore}
        </motion.div>
      )}

      {!hasMore && (
        <motion.p className="news-end">
          {t.news.end}
        </motion.p>
      )}
    </div>
  )
}

export default News
