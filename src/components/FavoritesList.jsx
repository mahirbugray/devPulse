import { useState, useEffect } from 'react'

const KEY = 'dp_favorites'

export function useFavorites() {
  const [favs, setFavs] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY) || '[]') } catch { return [] }
  })

  const toggle = (user) => {
    setFavs(prev => {
      const exists = prev.find(f => f.login === user.login)
      const next = exists
        ? prev.filter(f => f.login !== user.login)
        : [...prev, { login: user.login, avatar_url: user.avatar_url }].slice(-8)
      localStorage.setItem(KEY, JSON.stringify(next))
      return next
    })
  }

  const isFav = (login) => favs.some(f => f.login === login)

  return { favs, toggle, isFav }
}

export default function FavoritesList({ favs, onSelect, currentLogin }) {
  if (!favs.length) return null

  return (
    <div className="hidden sm:flex items-center gap-1.5 flex-shrink-0">
      <span className="text-[10px] text-gh-muted uppercase tracking-widest mr-1">Favs</span>
      {favs.map(f => (
        <button key={f.login} onClick={() => onSelect(f.login)}
          title={`@${f.login}`}
          className={`relative transition-transform hover:scale-110 ${currentLogin === f.login ? 'ring-2 ring-gh-blue ring-offset-1 ring-offset-gh-bg rounded-full' : ''}`}>
          <img src={f.avatar_url} alt={f.login}
            className="w-7 h-7 rounded-full border border-gh-border/30" />
        </button>
      ))}
    </div>
  )
}
