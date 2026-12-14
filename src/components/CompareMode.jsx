import { useState } from 'react'
import { Bar } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip } from 'chart.js'
import { fetchGitHubUser } from '../utils/api'
import { calcScore, calcImpact, calcDNA } from '../utils/scores'

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip)

function MiniProfile({ data }) {
  if (!data) return null
  const { user, repos } = data
  const impact = calcImpact(repos)
  const dna = calcDNA(repos)
  return (
    <div className="bg-gh-surface border border-gh-border rounded-xl p-4 flex-1">
      <div className="flex items-start gap-3 mb-3">
        <img src={user.avatar_url} alt={user.login} className="w-12 h-12 rounded-full border border-gh-border flex-shrink-0" />
        <div className="min-w-0">
          <p className="font-semibold text-gh-text truncate">{user.name || user.login}</p>
          <p className="text-xs text-gh-muted font-mono">@{user.login}</p>
          <span className="text-xs px-2 py-0.5 rounded-full mt-1 inline-block"
            style={{ color: dna.color, background: dna.bg }}>{dna.type}</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 text-center text-xs">
        <div className="bg-gh-bg rounded-lg p-2">
          <div className="font-bold text-gh-text">{user.public_repos}</div>
          <div className="text-gh-muted">Repo</div>
        </div>
        <div className="bg-gh-bg rounded-lg p-2">
          <div className="font-bold text-gh-text">{user.followers >= 1000 ? `${(user.followers/1000).toFixed(1)}k` : user.followers}</div>
          <div className="text-gh-muted">Takipçi</div>
        </div>
        <div className="bg-gh-bg rounded-lg p-2">
          <div className="font-bold text-gh-text">{impact.totalStars >= 1000 ? `${(impact.totalStars/1000).toFixed(1)}k` : impact.totalStars}</div>
          <div className="text-gh-muted">⭐ Yıldız</div>
        </div>
        <div className="bg-gh-bg rounded-lg p-2">
          <div className="font-bold text-gh-text">{impact.totalForks}</div>
          <div className="text-gh-muted">🍴 Fork</div>
        </div>
      </div>
    </div>
  )
}

function UserSearch({ label, onLoad }) {
  const [val, setVal] = useState('')
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState('')

  const search = async () => {
    if (!val.trim()) return
    setLoading(true); setErr('')
    try {
      const data = await fetchGitHubUser(val.trim())
      onLoad(data)
    } catch (e) { setErr(e.message) }
    finally { setLoading(false) }
  }

  return (
    <div className="flex flex-col gap-1 flex-1">
      <label className="text-xs text-gh-muted">{label}</label>
      <div className="flex gap-2">
        <input
          value={val}
          onChange={e => setVal(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && search()}
          placeholder="Kullanıcı adı..."
          className="flex-1 bg-gh-surface border border-gh-border rounded-lg px-3 py-2 text-sm text-gh-text placeholder-gh-muted focus:outline-none focus:border-gh-blue"
        />
        <button onClick={search} disabled={loading || !val.trim()}
          className="bg-gh-blue text-white rounded-lg px-4 py-2 text-sm font-medium disabled:opacity-50">
          {loading ? '...' : 'Ara'}
        </button>
      </div>
      {err && <p className="text-xs text-gh-red">{err}</p>}
    </div>
  )
}

export default function CompareMode() {
  const [left, setLeft] = useState(null)
  const [right, setRight] = useState(null)

  const makeBarData = () => {
    if (!left || !right) return null
    const lScore = calcScore(left.user, left.repos, left.events)
    const rScore = calcScore(right.user, right.repos, right.events)
    const lImpact = calcImpact(left.repos)
    const rImpact = calcImpact(right.repos)

    const labels = ['Dev Score', 'Repolar', 'Takipçi (100)', 'Yıldız (1k)']
    const lData = [lScore, left.user.public_repos, Math.round(left.user.followers / 100), Math.round(lImpact.totalStars / 1000)]
    const rData = [rScore, right.user.public_repos, Math.round(right.user.followers / 100), Math.round(rImpact.totalStars / 1000)]

    return {
      labels,
      datasets: [
        { label: left.user.login, data: lData, backgroundColor: '#58a6ff', borderRadius: 6 },
        { label: right.user.login, data: rData, backgroundColor: '#3fb950', borderRadius: 6 },
      ],
    }
  }

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { color: '#8b949e', font: { size: 12 } },
      },
      tooltip: {
        backgroundColor: '#161b22',
        borderColor: '#30363d',
        borderWidth: 1,
        titleColor: '#e6edf3',
        bodyColor: '#8b949e',
      },
    },
    scales: {
      x: { grid: { color: '#30363d' }, ticks: { color: '#8b949e' } },
      y: { grid: { color: '#30363d' }, ticks: { color: '#8b949e' } },
    },
  }

  const barData = makeBarData()

  return (
    <div className="space-y-5 fade-in">
      <div className="flex flex-col sm:flex-row gap-4">
        <UserSearch label="1. Kullanıcı" onLoad={setLeft} />
        <div className="flex items-end pb-1 text-gh-muted font-bold text-lg flex-shrink-0">VS</div>
        <UserSearch label="2. Kullanıcı" onLoad={setRight} />
      </div>

      {(left || right) && (
        <div className="flex gap-4">
          <MiniProfile data={left} />
          {!left && <div className="flex-1 bg-gh-surface border border-dashed border-gh-border rounded-xl p-8 flex items-center justify-center text-gh-muted text-sm">1. kullanıcıyı ara</div>}
          <MiniProfile data={right} />
          {!right && <div className="flex-1 bg-gh-surface border border-dashed border-gh-border rounded-xl p-8 flex items-center justify-center text-gh-muted text-sm">2. kullanıcıyı ara</div>}
        </div>
      )}

      {barData && (
        <div className="bg-gh-surface border border-gh-border rounded-xl p-5">
          <h3 className="text-sm font-semibold text-gh-text mb-4">İstatistik Karşılaştırması</h3>
          <div className="h-56">
            <Bar data={barData} options={barOptions} />
          </div>
        </div>
      )}

      {!left && !right && (
        <div className="text-center py-12 text-gh-muted text-sm">
          İki kullanıcı ara ve istatistiklerini karşılaştır
        </div>
      )}
    </div>
  )
}
