import { useState, useEffect, useRef } from 'react'
import FavoritesList from './FavoritesList'
import { setUrlUser } from '../hooks/useUrlUser'

const TABS = [
  { id: 'home',    label: 'Ana Sayfa', icon: '🏠' },
  { id: 'explore', label: 'Keşfet',    icon: '🌍' },
  { id: 'compare', label: 'Karşılaştır', icon: '⚖️' },
]

const GhIcon = () => (
  <svg viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
  </svg>
)

export default function Navbar({ onSearch, loading, user, activeTab, setActiveTab, favs, onFavSelect, isFav, onFavToggle, shareUrl, onLogoClick }) {
  const [value, setValue] = useState('')
  const [showHistory, setShowHistory] = useState(false)
  const [history, setHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem('dp_history') || '[]') } catch { return [] }
  })
  const inputRef = useRef(null)
  const historyRef = useRef(null)

  // Ctrl+K / "/" shortcut
  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey && e.key === 'k') || (e.key === '/' && document.activeElement.tagName !== 'INPUT')) {
        e.preventDefault()
        inputRef.current?.focus()
      }
      if (e.key === 'Escape') {
        setShowHistory(false)
        inputRef.current?.blur()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  // close history on outside click
  useEffect(() => {
    const handler = (e) => {
      if (historyRef.current && !historyRef.current.contains(e.target)) setShowHistory(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const submit = (q) => {
    const name = (q || value).trim()
    if (!name) return
    const next = [name, ...history.filter(h => h !== name)].slice(0, 8)
    setHistory(next)
    localStorage.setItem('dp_history', JSON.stringify(next))
    onSearch(name)
    setValue('')
    setShowHistory(false)
  }

  const removeHistory = (item, e) => {
    e.stopPropagation()
    const next = history.filter(h => h !== item)
    setHistory(next)
    localStorage.setItem('dp_history', JSON.stringify(next))
  }

  return (
    <header className="border-b border-gh-border/20 glass-strong sticky top-0 z-20">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex items-center gap-3 py-3">
          {/* Logo */}
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('devpulse:home'))}
            className="flex items-center gap-2 flex-shrink-0 group"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-neon-blue group-hover:scale-110 transition-transform">
              <GhIcon />
            </div>
            <span className="font-black shimmer-text text-sm tracking-tight hidden md:block">DevPulse</span>
          </button>

          {/* Search bar */}
          <div className="flex-1 relative" ref={historyRef}>
            <form onSubmit={(e) => { e.preventDefault(); submit() }}
              className={`flex items-center gap-2 glass border rounded-xl px-3 py-2 transition-all ${
                showHistory ? 'border-gh-blue/40 shadow-neon-blue' : 'border-gh-border/30 hover:border-gh-border/60'
              }`}>
              <svg className="w-4 h-4 text-gh-muted flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
              </svg>
              <input
                ref={inputRef}
                type="text"
                value={value}
                onChange={e => setValue(e.target.value)}
                onFocus={() => setShowHistory(true)}
                placeholder="GitHub kullanıcı ara..."
                className="flex-1 bg-transparent text-gh-text placeholder-gh-muted text-sm focus:outline-none font-mono min-w-0"
              />
              {value && (
                <button type="button" onClick={() => setValue('')}
                  className="text-gh-muted hover:text-gh-text transition-colors flex-shrink-0">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              )}
              {loading ? (
                <svg className="animate-spin w-4 h-4 text-gh-blue flex-shrink-0" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>
              ) : (
                <button type="submit" disabled={!value.trim()}
                  className="btn-primary text-white text-xs font-semibold px-3 py-1 rounded-lg disabled:opacity-30 flex-shrink-0">
                  Ara
                </button>
              )}
              <span className="hidden lg:flex items-center gap-0.5 text-[10px] text-gh-muted border border-gh-border/30 rounded px-1.5 py-0.5 flex-shrink-0">
                <span className="text-[9px]">Ctrl</span><span>+K</span>
              </span>
            </form>

            {/* Search history dropdown */}
            {showHistory && history.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 glass-strong border border-gh-border/30 rounded-2xl overflow-hidden z-30 shadow-card">
                <div className="px-3 py-2 border-b border-gh-border/20 flex items-center justify-between">
                  <span className="text-[11px] text-gh-muted font-semibold uppercase tracking-widest">Son Aramalar</span>
                  <button onClick={() => { setHistory([]); localStorage.removeItem('dp_history') }}
                    className="text-[11px] text-gh-muted hover:text-gh-red transition-colors">Temizle</button>
                </div>
                {history.map(item => (
                  <div key={item} onClick={() => submit(item)}
                    className="flex items-center gap-3 px-3 py-2.5 hover:bg-gh-blue/5 cursor-pointer transition-colors group">
                    <svg className="w-3.5 h-3.5 text-gh-muted flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    <span className="text-sm font-mono text-gh-text flex-1">@{item}</span>
                    <button onClick={(e) => removeHistory(item, e)}
                      className="opacity-0 group-hover:opacity-100 text-gh-muted hover:text-gh-red transition-all">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Favorites */}
          <FavoritesList favs={favs} onSelect={onFavSelect} currentLogin={user?.login} />

          {/* Active user chip + actions */}
          {user && (
            <div className="hidden sm:flex items-center gap-1.5 flex-shrink-0">
              <div className="flex items-center gap-2 glass border border-gh-border/30 rounded-xl px-2.5 py-1.5">
                <img src={user.avatar_url} alt={user.login} className="w-5 h-5 rounded-full" />
                <span className="text-xs font-mono text-gh-text truncate max-w-[70px]">{user.login}</span>
              </div>
              {/* Fav toggle */}
              <button onClick={() => onFavToggle(user)} title={isFav(user.login) ? 'Favorilerden çıkar' : 'Favorilere ekle'}
                className={`p-2 rounded-xl glass border transition-all ${isFav(user.login) ? 'border-gh-pink/40 text-gh-pink' : 'border-gh-border/30 text-gh-muted hover:text-gh-pink'}`}>
                <svg className="w-3.5 h-3.5" fill={isFav(user.login) ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
              {/* Share */}
              <button onClick={shareUrl} title="Profil linkini kopyala"
                className="p-2 rounded-xl glass border border-gh-border/30 text-gh-muted hover:text-gh-cyan transition-all">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
              </button>
            </div>
          )}

          {/* ? shortcut hint */}
          <button title="Klavye kısayolları (?)"
            className="hidden lg:flex items-center justify-center w-7 h-7 glass border border-gh-border/30 rounded-lg text-gh-muted hover:text-gh-text text-xs font-mono transition-all flex-shrink-0"
            onClick={() => window.dispatchEvent(new KeyboardEvent('keydown', { key: '?' }))}>
            ?
          </button>

          {/* Tab buttons */}
          <div className="hidden md:flex items-center gap-1 flex-shrink-0">
            {TABS.map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-xl transition-all ${
                  activeTab === tab.id
                    ? 'bg-gh-blue/15 text-gh-blue border border-gh-blue/30'
                    : 'text-gh-muted hover:text-gh-text hover:bg-gh-surface/50'
                }`}>
                <span>{tab.icon}</span>
                <span className="hidden lg:block">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Mobile tab menu */}
          <div className="flex md:hidden items-center gap-1 flex-shrink-0">
            {TABS.map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`text-base p-2 rounded-xl transition-all ${
                  activeTab === tab.id ? 'bg-gh-blue/15' : 'hover:bg-gh-surface/50'
                }`}>
                {tab.icon}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
