import { useState, useEffect } from 'react'

const BASE = 'https://api.github.com'

// Oturum boyunca tek seferlik önbellek
const cache = { data: null, promise: null }

export function useExplore() {
  const [state, setState] = useState(
    cache.data || { worldRepos: [], trDevs: [], topForked: [], loading: true }
  )

  useEffect(() => {
    if (cache.data) return // zaten yüklü

    if (!cache.promise) {
      cache.promise = Promise.all([
        fetch(`${BASE}/search/repositories?q=stars:>100000&sort=stars&order=desc&per_page=8`),
        fetch(`${BASE}/search/users?q=location:Turkey+followers:>50&sort=followers&order=desc&per_page=8`),
        fetch(`${BASE}/search/repositories?q=forks:>10000&sort=forks&order=desc&per_page=8`),
      ]).then(async ([worldRes, trRes, forkRes]) => {
        const result = {
          worldRepos: worldRes.ok ? (await worldRes.json()).items || [] : [],
          trDevs:     trRes.ok   ? (await trRes.json()).items   || [] : [],
          topForked:  forkRes.ok ? (await forkRes.json()).items  || [] : [],
          loading: false,
        }
        cache.data = result
        return result
      }).catch(() => {
        cache.promise = null
        return { worldRepos: [], trDevs: [], topForked: [], loading: false }
      })
    }

    cache.promise.then(result => setState(result))
  }, [])

  return state
}
