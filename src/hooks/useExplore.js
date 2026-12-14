import { useState, useEffect } from 'react'

const BASE = 'https://api.github.com'

export function useExplore() {
  const [worldRepos, setWorldRepos] = useState([])
  const [trDevs, setTrDevs] = useState([])
  const [topForked, setTopForked] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      try {
        const [worldRes, trRes, forkRes] = await Promise.all([
          fetch(`${BASE}/search/repositories?q=stars:>100000&sort=stars&order=desc&per_page=8`),
          fetch(`${BASE}/search/users?q=location:Turkey+followers:>50&sort=followers&order=desc&per_page=8`),
          fetch(`${BASE}/search/repositories?q=forks:>10000&sort=forks&order=desc&per_page=8`),
        ])
        if (worldRes.ok) setWorldRepos((await worldRes.json()).items || [])
        if (trRes.ok) setTrDevs((await trRes.json()).items || [])
        if (forkRes.ok) setTopForked((await forkRes.json()).items || [])
      } catch {}
      setLoading(false)
    }
    load()
  }, [])

  return { worldRepos, trDevs, topForked, loading }
}
