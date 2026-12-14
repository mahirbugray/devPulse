import { useEffect } from 'react'

export function useUrlUser(fetchUser) {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const u = params.get('user')
    if (u) fetchUser(u)
  }, [])
}

export function setUrlUser(username) {
  const url = new URL(window.location.href)
  if (username) {
    url.searchParams.set('user', username)
  } else {
    url.searchParams.delete('user')
  }
  window.history.replaceState({}, '', url)
}
