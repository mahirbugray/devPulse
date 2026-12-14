import { useState, useCallback } from 'react'

const BASE = 'https://api.github.com'

export function useGitHub() {
  const [user, setUser] = useState(null)
  const [repos, setRepos] = useState([])
  const [events, setEvents] = useState([])
  const [trending, setTrending] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchUser = useCallback(async (username) => {
    setLoading(true)
    setError(null)
    setUser(null)
    setRepos([])
    setEvents([])
    window.scrollTo({ top: 0, behavior: 'smooth' })

    try {
      const [userRes, reposRes, eventsRes] = await Promise.all([
        fetch(`${BASE}/users/${username}`),
        fetch(`${BASE}/users/${username}/repos?per_page=100&sort=pushed`),
        fetch(`${BASE}/users/${username}/events/public?per_page=10`),
      ])

      if (!userRes.ok) {
        if (userRes.status === 404) throw new Error('Kullanıcı bulunamadı')
        if (userRes.status === 403) throw new Error('API rate limit aşıldı, biraz bekle')
        throw new Error('GitHub API hatası')
      }

      const userData = await userRes.json()
      const reposData = reposRes.ok ? await reposRes.json() : []
      const eventsData = eventsRes.ok ? await eventsRes.json() : []

      setUser(userData)
      setRepos(reposData.sort((a, b) => b.stargazers_count - a.stargazers_count))
      setEvents(eventsData.filter(e => e.type === 'PushEvent' || e.type === 'CreateEvent' || e.type === 'PullRequestEvent').slice(0, 8))
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  const fetchTrending = useCallback(async () => {
    try {
      const since = new Date()
      since.setDate(since.getDate() - 7)
      const dateStr = since.toISOString().split('T')[0]
      const res = await fetch(`${BASE}/search/repositories?q=created:>${dateStr}&sort=stars&order=desc&per_page=6`)
      if (res.ok) {
        const data = await res.json()
        setTrending(data.items || [])
      }
    } catch {}
  }, [])

  const getLanguageStats = useCallback(() => {
    const langs = {}
    repos.forEach(repo => {
      if (repo.language) {
        langs[repo.language] = (langs[repo.language] || 0) + 1
      }
    })
    return Object.entries(langs)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([name, count]) => ({ name, count }))
  }, [repos])

  const resetUser = useCallback(() => {
    setUser(null)
    setRepos([])
    setEvents([])
    setError(null)
  }, [])

  return { user, repos, events, trending, loading, error, fetchUser, fetchTrending, getLanguageStats, resetUser }
}
