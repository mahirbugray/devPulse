const BADGES = [
  {
    id: 'star_100',
    icon: '⭐',
    label: '100+ Star',
    desc: 'En az 1 repoda 100+ yıldız',
    check: (user, repos) => repos.some(r => r.stargazers_count >= 100),
    color: '#d29922',
    bg: 'rgba(210,153,34,0.12)',
  },
  {
    id: 'star_1k',
    icon: '🌟',
    label: '1K Star Kulübü',
    desc: 'En az 1 repoda 1000+ yıldız',
    check: (user, repos) => repos.some(r => r.stargazers_count >= 1000),
    color: '#f0883e',
    bg: 'rgba(240,136,62,0.12)',
  },
  {
    id: 'star_10k',
    icon: '🏆',
    label: 'GitHub Legend',
    desc: 'En az 1 repoda 10K+ yıldız',
    check: (user, repos) => repos.some(r => r.stargazers_count >= 10000),
    color: '#d29922',
    bg: 'rgba(210,153,34,0.18)',
  },
  {
    id: 'polyglot',
    icon: '🌐',
    label: 'Polyglot Dev',
    desc: '5+ farklı programlama dili',
    check: (user, repos) => new Set(repos.map(r => r.language).filter(Boolean)).size >= 5,
    color: '#58a6ff',
    bg: 'rgba(88,166,255,0.12)',
  },
  {
    id: 'prolific',
    icon: '📦',
    label: 'Üretken Dev',
    desc: '50+ public repo',
    check: (user) => user.public_repos >= 50,
    color: '#3fb950',
    bg: 'rgba(63,185,80,0.12)',
  },
  {
    id: 'social',
    icon: '👥',
    label: 'Topluluk Yıldızı',
    desc: '500+ takipçi',
    check: (user) => user.followers >= 500,
    color: '#a371f7',
    bg: 'rgba(163,113,247,0.12)',
  },
  {
    id: 'influencer',
    icon: '🎙️',
    label: 'GitHub İnfluencer',
    desc: '5000+ takipçi',
    check: (user) => user.followers >= 5000,
    color: '#a371f7',
    bg: 'rgba(163,113,247,0.18)',
  },
  {
    id: 'forker',
    icon: '🍴',
    label: 'Fork Manyağı',
    desc: 'Toplam 500+ fork',
    check: (user, repos) => repos.reduce((s, r) => s + r.forks_count, 0) >= 500,
    color: '#58a6ff',
    bg: 'rgba(88,166,255,0.12)',
  },
  {
    id: 'veteran',
    icon: '🎖️',
    label: 'GitHub Veteran',
    desc: '5+ yıllık GitHub hesabı',
    check: (user) => {
      const years = (Date.now() - new Date(user.created_at)) / (1000 * 60 * 60 * 24 * 365)
      return years >= 5
    },
    color: '#8b949e',
    bg: 'rgba(139,148,158,0.12)',
  },
  {
    id: 'open_source',
    icon: '🔓',
    label: 'Open Source Hero',
    desc: 'Çoğu repo lisanslı',
    check: (user, repos) => repos.filter(r => r.license).length >= 5,
    color: '#3fb950',
    bg: 'rgba(63,185,80,0.12)',
  },
  {
    id: 'active',
    icon: '⚡',
    label: 'Hiper Aktif',
    desc: 'Son 30 günde 20+ event',
    check: (user, repos, events) => {
      const cutoff = Date.now() - 30 * 24 * 60 * 60 * 1000
      return events.filter(e => new Date(e.created_at) > cutoff).length >= 20
    },
    color: '#3fb950',
    bg: 'rgba(63,185,80,0.12)',
  },
  {
    id: 'hired',
    icon: '💼',
    label: 'İşe Alınabilir',
    desc: 'GitHub profili işe hazır',
    check: (user) => user.hireable,
    color: '#58a6ff',
    bg: 'rgba(88,166,255,0.12)',
  },
]

export default function BadgeSystem({ user, repos, events }) {
  const earned = BADGES.filter(b => {
    try { return b.check(user, repos, events) } catch { return false }
  })
  const locked = BADGES.filter(b => !earned.includes(b))

  return (
    <div className="bg-gh-surface border border-gh-border rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gh-text flex items-center gap-2">
          🎖️ Rozetler
        </h3>
        <span className="text-xs text-gh-muted bg-gh-bg border border-gh-border px-2 py-0.5 rounded-full">
          {earned.length}/{BADGES.length} kazanıldı
        </span>
      </div>

      {earned.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {earned.map(b => (
            <div key={b.id} title={b.desc}
              className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full cursor-default transition-transform hover:scale-105"
              style={{ color: b.color, background: b.bg, border: `1px solid ${b.color}30` }}>
              <span>{b.icon}</span>
              <span>{b.label}</span>
            </div>
          ))}
        </div>
      )}

      {locked.length > 0 && (
        <div>
          <p className="text-xs text-gh-muted mb-2">Henüz kazanılmadı:</p>
          <div className="flex flex-wrap gap-2">
            {locked.map(b => (
              <div key={b.id} title={b.desc}
                className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full text-gh-muted border border-gh-border cursor-default opacity-50">
                <span className="grayscale">{b.icon}</span>
                <span>{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
