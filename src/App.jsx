import { useState, useEffect, useRef } from 'react'
import { useGitHub } from './hooks/useGitHub'
import { useScrollReveal } from './hooks/useScrollReveal'
import { useUrlUser, setUrlUser } from './hooks/useUrlUser'
import { useFavorites } from './components/FavoritesList'
import Navbar from './components/Navbar'
import UserProfile from './components/UserProfile'
import RepoCard from './components/RepoCard'
import LanguageChart from './components/LanguageChart'
import TrendingRepos from './components/TrendingRepos'
import ActivityFeed from './components/ActivityFeed'
import SkeletonLoader from './components/SkeletonLoader'
import StatsRow from './components/StatsRow'
import DevRadarChart from './components/DevRadarChart'
import CareerTimeline from './components/CareerTimeline'
import ContribRepos from './components/ContribRepos'
import CompareMode from './components/CompareMode'
import ExploreSection from './components/ExploreSection'
import BadgeSystem from './components/BadgeSystem'
import NightOwlBadge from './components/NightOwlBadge'
import LanguageEvolution from './components/LanguageEvolution'
import CommitHeatmap from './components/CommitHeatmap'
import DevQuiz from './components/DevQuiz'
import PinnedRepos from './components/PinnedRepos'
import ParticleCanvas from './components/ParticleCanvas'
import TypeWriter from './components/TypeWriter'
import AnimatedCounter from './components/AnimatedCounter'
import KeyboardShortcuts from './components/KeyboardShortcuts'
import DevCard from './components/DevCard'
import StarTrend from './components/StarTrend'

const POPULAR = ['torvalds', 'gaearon', 'tj', 'yyx990803', 'sindresorhus']

export default function App() {
  const { user, repos, events, trending, loading, error, fetchUser, getLanguageStats, resetUser } = useGitHub()
  const [showAll, setShowAll] = useState(false)
  const [activeTab, setActiveTab] = useState('home')
  const [shareToast, setShareToast] = useState(false)
  const [trendRepo, setTrendRepo] = useState(null)
  const { favs, toggle: favToggle, isFav } = useFavorites()
  const pageRef = useScrollReveal('reveal')
  useScrollReveal('reveal-left')
  useScrollReveal('reveal-right')

  const languages = getLanguageStats()
  const displayedRepos = showAll ? repos : repos.slice(0, 6)

  const handleSearch = (name) => {
    fetchUser(name)
    setActiveTab('home')
    setUrlUser(name)
    setShowAll(false)
    setTrendRepo(null)
  }

  const handleLogoClick = () => {
    resetUser()
    setActiveTab('home')
    setUrlUser(null)
    setShowAll(false)
    setTrendRepo(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    window.addEventListener('devpulse:home', handleLogoClick)
    return () => window.removeEventListener('devpulse:home', handleLogoClick)
  }, [])

  const handleTabChange = (tab) => {
    setActiveTab(tab)
    if (tab !== 'home') window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const shareUrl = async () => {
    const url = window.location.href
    try {
      await navigator.clipboard.writeText(url)
      setShareToast(true)
      setTimeout(() => setShareToast(false), 2500)
    } catch {
      prompt('Bu linki kopyala:', url)
    }
  }

  // Auto-load user from URL on mount
  useUrlUser(handleSearch)

  return (
    <div className="min-h-screen bg-gh-bg" ref={pageRef}>
      <Navbar
        onSearch={handleSearch}
        loading={loading}
        user={user}
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        favs={favs}
        onFavSelect={handleSearch}
        isFav={isFav}
        onFavToggle={favToggle}
        shareUrl={shareUrl}
        onLogoClick={handleLogoClick}
      />

      <KeyboardShortcuts onTabChange={handleTabChange} />

      {/* Share toast */}
      {shareToast && (
        <div className="fixed bottom-6 right-6 z-50 glass-strong border border-gh-cyan/30 rounded-2xl px-4 py-3 text-sm text-gh-cyan shadow-card fade-in flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          Profil linki kopyalandı!
        </div>
      )}

      <main className="max-w-[1400px] mx-auto px-6 py-8">
        {/* ── Compare tab ── */}
        {activeTab === 'compare' && <CompareMode />}

        {/* ── Explore tab ── */}
        {activeTab === 'explore' && (
          <div className="fade-in">
            <div className="mb-6">
              <h2 className="text-xl font-bold gradient-text mb-1">Keşfet</h2>
              <p className="text-sm text-gh-muted">GitHub dünyasında neler oluyor</p>
            </div>
            <ExploreSection onSearch={handleSearch} />
            <div className="mt-8 max-w-lg mx-auto"><DevQuiz /></div>
          </div>
        )}

        {/* ── Home tab ── */}
        {activeTab === 'home' && (
          <>
            {/* Hero */}
            {!user && !loading && !error && (
              <div className="fade-in">
                <div className="hero-grid rounded-3xl border border-gh-border/20 px-6 py-24 text-center mb-10 relative overflow-hidden">
                  <ParticleCanvas />
                  <div className="orb blob w-80 h-80 bg-gh-blue left-0 top-0 float-glow" style={{ animationDelay: '0s' }} />
                  <div className="orb blob w-64 h-64 bg-gh-purple right-0 bottom-0 float-glow" style={{ animationDelay: '4s' }} />

                  <div className="relative z-10">
                    <div className="inline-flex items-center gap-2 glass border border-gh-border/30 rounded-full px-4 py-1.5 mb-8 text-xs text-gh-muted">
                      <span className="w-1.5 h-1.5 rounded-full bg-gh-green pulse-dot" />
                      GitHub REST API · Canlı Veri · API Key Gerekmez
                    </div>

                    <h1 className="text-5xl sm:text-6xl font-black mb-4 gradient-text leading-[1.1] tracking-tight">
                      GitHub Developer<br />Dashboard
                    </h1>

                    <p className="text-gh-muted text-lg mb-3 max-w-md mx-auto leading-relaxed">
                      Herhangi bir developer'ın profilini, kariyer analizini ve topluluk etkisini keşfet
                    </p>

                    <div className="text-sm text-gh-muted mb-10 h-6">
                      <TypeWriter />
                    </div>

                    <div className="flex flex-wrap justify-center items-center gap-2 text-xs mt-4">
                      <span className="text-gh-muted">Hızlı dene:</span>
                      {POPULAR.map((u, i) => (
                        <button key={u} onClick={() => handleSearch(u)}
                          style={{ animationDelay: `${i * 0.08}s` }}
                          className="font-mono text-gh-blue hover:text-white glass border border-gh-border/30 hover:border-gh-blue/60 hover:bg-gh-blue/20 px-3 py-1.5 rounded-full transition-all ripple">
                          @{u}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Stats teaser */}
                <div className="grid grid-cols-3 gap-4 mb-10 stagger">
                  {[
                    { label: 'Aktif Repo', value: '220M+', color: '#60a5fa' },
                    { label: 'Developer', value: '100M+', color: '#a78bfa' },
                    { label: 'Commit/gün', value: '10M+', color: '#4ade80' },
                  ].map(s => (
                    <div key={s.label} className="glass-strong border border-gh-border/30 rounded-2xl p-4 text-center glow-border">
                      <div className="text-2xl font-black" style={{ color: s.color }}>{s.value}</div>
                      <div className="text-xs text-gh-muted mt-1">{s.label}</div>
                    </div>
                  ))}
                </div>

                <ExploreSection onSearch={handleSearch} />
                <div className="mt-8 max-w-lg mx-auto"><DevQuiz /></div>
              </div>
            )}

            {loading && <SkeletonLoader />}

            {error && (
              <div className="text-center py-20 fade-in">
                <div className="glass border border-gh-red/20 rounded-3xl p-10 max-w-sm mx-auto">
                  <div className="w-14 h-14 rounded-2xl bg-gh-red/10 flex items-center justify-center mx-auto mb-5">
                    <svg className="w-7 h-7 text-gh-red" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-3.25a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0v-3.5A.75.75 0 0 1 8 4.75zm0 8a1 1 0 1 1 0-2 1 1 0 0 1 0 2z" />
                    </svg>
                  </div>
                  <p className="text-gh-text font-semibold mb-2 text-lg">{error}</p>
                  <p className="text-gh-muted text-sm">Kullanıcı adını kontrol edip tekrar dene</p>
                </div>
              </div>
            )}

            {user && !loading && (
              <div className="space-y-5 fade-in">
                {/* Profile header with DevCard button */}
                <div className="reveal">
                  <UserProfile user={user} repos={repos} />
                  <div className="flex flex-wrap gap-2 mt-3 px-1">
                    <DevCard user={user} repos={repos} events={events} />
                    <button onClick={shareUrl}
                      className="flex items-center gap-2 glass border border-gh-border/30 hover:border-gh-cyan/40 hover:bg-gh-cyan/5 text-gh-muted hover:text-gh-cyan rounded-xl px-3 py-2 text-xs font-medium transition-all ripple">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                      </svg>
                      Profil Paylaş
                    </button>
                    <a href={user.html_url} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-2 glass border border-gh-border/30 hover:border-gh-green/40 text-gh-muted hover:text-gh-green rounded-xl px-3 py-2 text-xs font-medium transition-all">
                      <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5">
                        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
                      </svg>
                      GitHub'da Gör
                    </a>
                  </div>
                </div>

                <StatsRow user={user} repos={repos} events={events} />
                <div className="reveal"><CommitHeatmap events={events} /></div>
                <div className="reveal"><BadgeSystem user={user} repos={repos} events={events} /></div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                  <div className="lg:col-span-2 space-y-5">
                    <div className="reveal-left"><PinnedRepos repos={repos} /></div>

                    {repos.length > 0 && (
                      <div className="reveal-left">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="text-sm font-semibold text-gh-text flex items-center gap-2">
                            Tüm Repolar
                            <span className="text-xs text-gh-muted font-normal glass border border-gh-border/30 rounded-full px-2 py-0.5">
                              <AnimatedCounter value={repos.length} duration={800} />
                            </span>
                          </h3>
                          {repos.length > 6 && (
                            <button onClick={() => setShowAll(v => !v)}
                              className="text-xs text-gh-blue hover:underline">
                              {showAll ? 'Daha az göster' : `Tümünü gör (${repos.length})`}
                            </button>
                          )}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {displayedRepos.map((r, i) => (
                            <div key={r.id} className="reveal" style={{ transitionDelay: `${i * 0.04}s` }}>
                              <div>
                                <RepoCard repo={r} />
                                {r.stargazers_count > 10 && (
                                  <button
                                    onClick={() => setTrendRepo(trendRepo?.id === r.id ? null : r)}
                                    className="mt-1 text-[11px] text-gh-muted hover:text-gh-blue transition-colors pl-1">
                                    {trendRepo?.id === r.id ? '▲ Trend gizle' : '📈 Star trendi'}
                                  </button>
                                )}
                                {trendRepo?.id === r.id && (
                                  <div className="mt-2"><StarTrend repo={r} /></div>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="reveal-left"><ContribRepos repos={repos} /></div>
                    <div className="reveal-left"><LanguageEvolution repos={repos} /></div>
                  </div>

                  <div className="space-y-5">
                    <div className="reveal-right"><NightOwlBadge events={events} /></div>
                    {languages.length > 0 && <div className="reveal-right"><LanguageChart languages={languages} /></div>}
                    <div className="reveal-right"><DevRadarChart user={user} repos={repos} events={events} /></div>
                    <div className="reveal-right"><CareerTimeline user={user} repos={repos} /></div>
                    <div className="reveal-right"><DevQuiz /></div>
                    {events.length > 0 && <div className="reveal-right"><ActivityFeed events={events} /></div>}
                    {trending.length > 0 && <div className="reveal-right"><TrendingRepos repos={trending} /></div>}
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </main>

      <footer className="border-t border-gh-border/20 mt-20 py-10 glass-strong">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <svg viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" /></svg>
            </div>
            <span className="text-sm text-gh-muted">
              <span className="font-semibold shimmer-text">DevPulse</span> — GitHub REST API üzerine inşa edildi
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs text-gh-muted">
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-gh-green pulse-dot" />Canlı veri</span>
            <span>Kayıt gerekmez</span>
            <button onClick={() => window.dispatchEvent(new KeyboardEvent('keydown', { key: '?' }))}
              className="hover:text-gh-text transition-colors">
              <kbd className="px-1 py-0.5 glass border border-gh-border/30 rounded text-[10px] font-mono">?</kbd> kısayollar
            </button>
          </div>
        </div>
      </footer>
    </div>
  )
}
