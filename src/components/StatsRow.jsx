import { calcScore, getGrade, calcDNA, calcImpact, calcActivity } from '../utils/scores'
import ScoreGauge from './ScoreGauge'
import AnimatedCounter from './AnimatedCounter'

export default function StatsRow({ user, repos, events }) {
  const score = calcScore(user, repos, events)
  const grade = getGrade(score)
  const dna = calcDNA(repos)
  const impact = calcImpact(repos)
  const activity = calcActivity(events)

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 stagger">
      {/* Dev Score */}
      <div className="stat-card-score glass-strong border border-gh-border/40 rounded-3xl p-5 card-hover glow-border breathe">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-semibold text-gh-muted uppercase tracking-widest">Dev Score</span>
          <span className="text-xs px-2 py-0.5 rounded-full font-semibold"
            style={{ color: grade.color, background: grade.bg }}>{grade.label}</span>
        </div>
        <div className="flex items-center justify-center py-1">
          <ScoreGauge score={score} grade={grade} />
        </div>
      </div>

      {/* Developer DNA */}
      <div className="stat-card-dna glass-strong border border-gh-border/40 rounded-3xl p-5 card-hover glow-border">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[11px] font-semibold text-gh-muted uppercase tracking-widest">Dev DNA</span>
          <span className="text-lg float-badge">🧬</span>
        </div>
        <div className="mb-3">
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold px-3 py-1.5 rounded-xl"
            style={{ color: dna.color, background: dna.bg }}>
            {dna.type}
          </span>
        </div>
        <p className="text-xs text-gh-muted">
          <AnimatedCounter value={repos.filter(r => r.language).length} duration={900} suffix=" repo analiz edildi" />
        </p>
      </div>

      {/* Impact */}
      <div className="stat-card-impact glass-strong border border-gh-border/40 rounded-3xl p-5 card-hover glow-border">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[11px] font-semibold text-gh-muted uppercase tracking-widest">Toplam Etki</span>
          <span className="text-lg float-badge">⚡</span>
        </div>
        <div className="text-3xl font-black text-gh-text mb-2 tabular-nums">
          <AnimatedCounter value={impact.total} duration={1200} />
        </div>
        <div className="flex gap-3 text-xs text-gh-muted">
          <span>⭐ <AnimatedCounter value={impact.totalStars} duration={1000} /></span>
          <span>🍴 <AnimatedCounter value={impact.totalForks} duration={1000} /></span>
        </div>
      </div>

      {/* Activity */}
      <div className="stat-card-active glass-strong border border-gh-border/40 rounded-3xl p-5 card-hover glow-border">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[11px] font-semibold text-gh-muted uppercase tracking-widest">Aktiflik</span>
          <span className="text-lg float-badge">🌊</span>
        </div>
        <div className="mb-2">
          <span className="inline-flex items-center gap-2 text-sm font-semibold px-3 py-1.5 rounded-xl"
            style={{ color: activity.color, background: activity.bg }}>
            <span className="w-1.5 h-1.5 rounded-full pulse-dot" style={{ background: activity.color }} />
            {activity.level}
          </span>
        </div>
        <p className="text-xs text-gh-muted">
          <AnimatedCounter value={events.length} duration={800} suffix=" son public event" />
        </p>
      </div>
    </div>
  )
}
