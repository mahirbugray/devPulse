import { useState } from 'react'
import { useExplore } from '../hooks/useExplore'

const LANG_COLORS = {
  JavaScript: '#f7df1e', TypeScript: '#3178c6', Python: '#3572A5', Java: '#b07219',
  'C#': '#178600', 'C++': '#f34b7d', PHP: '#4F5D95', Ruby: '#701516',
  Go: '#00ADD8', Rust: '#dea584', Swift: '#ffac45', Kotlin: '#A97BFF',
  HTML: '#e34c26', CSS: '#563d7c', Shell: '#89e051', C: '#555555',
}

const fmt = (n) => n >= 1000 ? `${(n / 1000).toFixed(1)}k` : n

function RepoRow({ repo, rank, stat, statIcon, statColor = '#d29922' }) {
  return (
    <a href={repo.html_url} target="_blank" rel="noopener noreferrer"
      className="flex items-center gap-3 py-3 px-3 rounded-lg hover:bg-gh-bg/60 transition-colors group">
      <span className="text-xs text-gh-muted font-mono w-5 text-right flex-shrink-0">{rank}</span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm text-gh-blue font-medium group-hover:underline truncate">{repo.full_name}</span>
          {repo.language && (
            <span className="flex items-center gap-1 text-xs text-gh-muted">
              <span className="w-2 h-2 rounded-full" style={{ background: LANG_COLORS[repo.language] || '#8b949e' }} />
              {repo.language}
            </span>
          )}
        </div>
        {repo.description && (
          <p className="text-xs text-gh-muted mt-0.5 truncate">{repo.description}</p>
        )}
      </div>
      <div className="flex items-center gap-1 text-xs flex-shrink-0 font-medium" style={{ color: statColor }}>
        <span>{statIcon}</span>
        <span>{fmt(stat)}</span>
      </div>
    </a>
  )
}

function DevCard({ dev, onSearch }) {
  return (
    <button onClick={() => onSearch(dev.login)}
      className="flex items-center gap-3 p-3 rounded-xl bg-gh-bg border border-gh-border hover:border-gh-blue transition-all hover:-translate-y-0.5 w-full text-left group">
      <img src={dev.avatar_url} alt={dev.login} className="w-10 h-10 rounded-full border border-gh-border flex-shrink-0" />
      <div className="min-w-0">
        <p className="text-sm font-medium text-gh-text group-hover:text-gh-blue transition-colors truncate">@{dev.login}</p>
        <p className="text-xs text-gh-muted">Türkiye 🇹🇷</p>
      </div>
    </button>
  )
}

const TABS = [
  { id: 'world', label: '🌍 Dünya Geneli', sub: 'En çok yıldızlı' },
  { id: 'tr', label: '🇹🇷 Türkiye', sub: 'Öne çıkan geliştiriciler' },
  { id: 'forked', label: '🔀 En Çok Katkı', sub: 'En çok fork yapılan' },
]

export default function ExploreSection({ onSearch }) {
  const { worldRepos, trDevs, topForked, loading } = useExplore()
  const [tab, setTab] = useState('world')

  return (
    <div className="explore-card rounded-2xl border border-gh-border overflow-hidden">
      <div className="flex items-center gap-2 px-4 pt-4 pb-0 border-b border-gh-border bg-gh-surface/50">
        {TABS.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`pb-3 px-2 text-sm font-medium transition-colors border-b-2 -mb-px ${
              tab === t.id
                ? 'text-gh-text border-gh-blue'
                : 'text-gh-muted border-transparent hover:text-gh-text'
            }`}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="bg-gh-surface/30 min-h-[320px]">
        {loading && (
          <div className="space-y-3 p-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="skeleton h-10 rounded-lg" />
            ))}
          </div>
        )}

        {!loading && tab === 'world' && (
          <div className="divide-y divide-gh-border/50">
            {worldRepos.map((r, i) => (
              <RepoRow key={r.id} repo={r} rank={i + 1}
                stat={r.stargazers_count} statIcon="⭐" statColor="#d29922" />
            ))}
          </div>
        )}

        {!loading && tab === 'tr' && (
          <div className="p-4">
            <p className="text-xs text-gh-muted mb-3">Türkiye merkezli, en çok takipçili GitHub geliştiricileri</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {trDevs.map(dev => (
                <DevCard key={dev.id} dev={dev} onSearch={onSearch} />
              ))}
            </div>
            {trDevs.length === 0 && (
              <p className="text-center text-gh-muted text-sm py-8">Veri yükleniyor...</p>
            )}
          </div>
        )}

        {!loading && tab === 'forked' && (
          <div className="divide-y divide-gh-border/50">
            {topForked.map((r, i) => (
              <RepoRow key={r.id} repo={r} rank={i + 1}
                stat={r.forks_count} statIcon="🍴" statColor="#3fb950" />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
