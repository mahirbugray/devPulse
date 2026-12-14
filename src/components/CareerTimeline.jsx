import { calcCareerMilestones } from '../utils/scores'

const TYPE_COLORS = {
  join: '#3fb950',
  first: '#58a6ff',
  star: '#d29922',
  latest: '#a371f7',
}

export default function CareerTimeline({ user, repos }) {
  const milestones = calcCareerMilestones(user, repos)
  if (milestones.length < 2) return null

  const start = milestones[0].date
  const end = milestones[milestones.length - 1].date
  const totalMs = end - start || 1

  return (
    <div className="bg-gh-surface border border-gh-border rounded-xl p-5 fade-in">
      <h3 className="text-sm font-semibold text-gh-text mb-5">Kariyer Zaman Çizelgesi</h3>

      <div className="relative">
        <div className="absolute left-3.5 top-0 bottom-0 w-px bg-gh-border" />

        <div className="space-y-5">
          {milestones.map((m, i) => {
            const color = TYPE_COLORS[m.type] || '#8b949e'
            const pct = Math.round(((m.date - start) / totalMs) * 100)
            return (
              <div key={i} className="flex gap-4 items-start">
                <div
                  className="w-7 h-7 rounded-full border-2 border-gh-bg flex items-center justify-center flex-shrink-0 relative z-10"
                  style={{ backgroundColor: color + '30', borderColor: color }}
                >
                  <i className={`ti ${m.icon} text-xs`} style={{ color }} />
                </div>
                <div className="flex-1 min-w-0 pb-1">
                  <p className="text-sm text-gh-text font-medium leading-tight truncate">{m.label}</p>
                  {m.sub && <p className="text-xs text-gh-muted mt-0.5">{m.sub}</p>}
                  <p className="text-xs text-gh-muted mt-0.5">
                    {m.date.toLocaleDateString('tr-TR', { year: 'numeric', month: 'short' })}
                    {i > 0 && <span className="ml-2 opacity-60">{pct}% noktasında</span>}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="mt-5 pt-4 border-t border-gh-border">
        <div className="flex justify-between text-xs text-gh-muted mb-1.5">
          <span>{milestones[0].date.getFullYear()}</span>
          <span>{milestones[milestones.length - 1].date.getFullYear()}</span>
        </div>
        <div className="w-full h-1.5 bg-gh-bg rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-gh-green to-gh-blue rounded-full" style={{ width: '100%' }} />
        </div>
        <p className="text-xs text-gh-muted text-center mt-2">
          {Math.round((Date.now() - start) / (1000 * 60 * 60 * 24 * 365))} yıllık GitHub serüveni
        </p>
      </div>
    </div>
  )
}
