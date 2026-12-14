export default function NightOwlBadge({ events }) {
  if (!events.length) return null

  const hours = events
    .map(e => new Date(e.created_at).getHours())
    .filter(h => !isNaN(h))

  const counts = Array(24).fill(0)
  hours.forEach(h => counts[h]++)

  const morning = counts.slice(5, 12).reduce((a, b) => a + b, 0)   // 05-12
  const afternoon = counts.slice(12, 18).reduce((a, b) => a + b, 0) // 12-18
  const evening = counts.slice(18, 23).reduce((a, b) => a + b, 0)   // 18-23
  const night = counts.slice(0, 5).reduce((a, b) => a + b, 0) + counts[23] // 23-05

  const total = morning + afternoon + evening + night || 1

  const slots = [
    { label: 'Sabah', emoji: '🌅', value: morning, color: '#d29922' },
    { label: 'Öğlen', emoji: '☀️', value: afternoon, color: '#f0883e' },
    { label: 'Akşam', emoji: '🌆', value: evening, color: '#58a6ff' },
    { label: 'Gece', emoji: '🌙', value: night, color: '#a371f7' },
  ]

  const peak = slots.reduce((a, b) => a.value > b.value ? a : b)

  const profiles = {
    'Sabah': { title: 'Early Bird 🌅', desc: 'Sabah erken kalkar, en iyi işi sabah yapar.' },
    'Öğlen': { title: 'Daytime Dev ☀️', desc: 'Klasik iş saatlerinde en verimli.' },
    'Akşam': { title: 'Evening Hacker 🌆', desc: 'Gün biterken motoru ısınır.' },
    'Gece': { title: 'Night Owl 🦉', desc: 'Gece geç saatlerde kod yazar, dünya uyurken çalışır.' },
  }

  const profile = profiles[peak.label]

  const barData = [
    { h: '00', v: counts[0] }, { h: '03', v: counts[3] }, { h: '06', v: counts[6] },
    { h: '09', v: counts[9] }, { h: '12', v: counts[12] }, { h: '15', v: counts[15] },
    { h: '18', v: counts[18] }, { h: '21', v: counts[21] }, { h: '23', v: counts[23] },
  ]
  const maxBar = Math.max(...barData.map(b => b.v), 1)

  return (
    <div className="bg-gh-surface border border-gh-border rounded-2xl p-5">
      <h3 className="text-sm font-semibold text-gh-text mb-4">🕐 Kodlama Zamanı</h3>

      <div className="flex items-center gap-3 bg-gh-bg border border-gh-border rounded-xl p-3 mb-4">
        <div className="text-2xl">{peak.emoji}</div>
        <div>
          <div className="text-sm font-bold" style={{ color: peak.color }}>{profile.title}</div>
          <div className="text-xs text-gh-muted">{profile.desc}</div>
        </div>
      </div>

      {/* Bar mini-chart */}
      <div className="flex items-end gap-0.5 h-12 mb-1">
        {barData.map(({ h, v }) => {
          const pct = (v / maxBar) * 100
          const hour = parseInt(h)
          const slotColor = hour >= 5 && hour < 12 ? '#d29922'
            : hour >= 12 && hour < 18 ? '#f0883e'
            : hour >= 18 && hour < 23 ? '#58a6ff'
            : '#a371f7'
          return (
            <div key={h} className="flex-1 flex flex-col items-center gap-0.5">
              <div className="w-full rounded-sm transition-all"
                style={{ height: `${Math.max(pct, 4)}%`, background: slotColor, opacity: v ? 1 : 0.2 }} />
            </div>
          )
        })}
      </div>
      <div className="flex justify-between text-[10px] text-gh-muted px-0.5">
        {barData.map(({ h }) => <span key={h}>{h}</span>)}
      </div>

      {/* Distribution */}
      <div className="grid grid-cols-4 gap-2 mt-4">
        {slots.map(s => (
          <div key={s.label} className="text-center">
            <div className="text-base">{s.emoji}</div>
            <div className="text-xs font-semibold tabular-nums" style={{ color: s.color }}>
              {Math.round((s.value / total) * 100)}%
            </div>
            <div className="text-[10px] text-gh-muted">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
