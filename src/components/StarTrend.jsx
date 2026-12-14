import { useState, useEffect, useRef } from 'react'

const COLORS = { line: '#60a5fa', fill: 'rgba(96,165,250,0.12)', point: '#a78bfa' }

async function fetchStarHistory(owner, repo) {
  const headers = { Accept: 'application/vnd.github.v3.star+json' }
  const first = await fetch(`https://api.github.com/repos/${owner}/${repo}/stargazers?per_page=1`, { headers })
  const link = first.headers.get('Link') || ''
  const lastMatch = link.match(/page=(\d+)>; rel="last"/)
  const totalPages = lastMatch ? parseInt(lastMatch[1]) : 1
  const perPage = 100

  const totalStars = totalPages * perPage
  if (totalStars <= 0) return []

  const sampleCount = Math.min(10, totalPages)
  const pages = Array.from({ length: sampleCount }, (_, i) =>
    Math.round(1 + i * (totalPages - 1) / Math.max(sampleCount - 1, 1))
  )
  const uniquePages = [...new Set(pages)]

  const results = await Promise.all(
    uniquePages.map(p =>
      fetch(`https://api.github.com/repos/${owner}/${repo}/stargazers?per_page=${perPage}&page=${p}`, { headers })
        .then(r => r.ok ? r.json() : [])
    )
  )

  const points = []
  uniquePages.forEach((page, i) => {
    const stars = results[i]
    if (stars.length) {
      const mid = stars[Math.floor(stars.length / 2)]
      const date = new Date(mid.starred_at)
      const cumulative = Math.min((page - 1) * perPage + Math.floor(stars.length / 2), totalStars)
      points.push({ date, cumulative })
    }
  })

  points.sort((a, b) => a.date - b.date)
  return points
}

function drawChart(canvas, points) {
  if (!canvas || !points.length) return
  const ctx = canvas.getContext('2d')
  const W = canvas.width, H = canvas.height
  const PAD = { top: 20, right: 20, bottom: 40, left: 55 }
  const cW = W - PAD.left - PAD.right
  const cH = H - PAD.top - PAD.bottom

  ctx.clearRect(0, 0, W, H)

  const minDate = points[0].date.getTime()
  const maxDate = points[points.length - 1].date.getTime()
  const maxStar = points[points.length - 1].cumulative
  const dateRange = maxDate - minDate || 1

  const px = (d) => PAD.left + ((d.getTime() - minDate) / dateRange) * cW
  const py = (v) => PAD.top + cH - (v / maxStar) * cH

  // Grid lines
  ctx.strokeStyle = 'rgba(30,30,74,0.6)'
  ctx.lineWidth = 1
  for (let i = 0; i <= 4; i++) {
    const y = PAD.top + (cH / 4) * i
    ctx.beginPath(); ctx.moveTo(PAD.left, y); ctx.lineTo(W - PAD.right, y); ctx.stroke()
    const val = maxStar - (maxStar / 4) * i
    ctx.fillStyle = '#4a5080'
    ctx.font = '10px monospace'
    ctx.textAlign = 'right'
    ctx.fillText(val >= 1000 ? `${(val / 1000).toFixed(0)}k` : val.toFixed(0), PAD.left - 6, y + 4)
  }

  // Fill area
  ctx.beginPath()
  ctx.moveTo(px(points[0].date), py(points[0].cumulative))
  points.forEach(p => ctx.lineTo(px(p.date), py(p.cumulative)))
  ctx.lineTo(px(points[points.length - 1].date), PAD.top + cH)
  ctx.lineTo(px(points[0].date), PAD.top + cH)
  ctx.closePath()
  ctx.fillStyle = COLORS.fill
  ctx.fill()

  // Line
  ctx.beginPath()
  ctx.moveTo(px(points[0].date), py(points[0].cumulative))
  points.forEach(p => ctx.lineTo(px(p.date), py(p.cumulative)))
  ctx.strokeStyle = COLORS.line
  ctx.lineWidth = 2
  ctx.lineJoin = 'round'
  ctx.stroke()

  // Points
  points.forEach(p => {
    ctx.beginPath()
    ctx.arc(px(p.date), py(p.cumulative), 4, 0, Math.PI * 2)
    ctx.fillStyle = COLORS.point
    ctx.fill()
    ctx.strokeStyle = '#07071a'
    ctx.lineWidth = 2
    ctx.stroke()
  })

  // X labels (years)
  const years = [...new Set(points.map(p => p.date.getFullYear()))]
  ctx.textAlign = 'center'
  ctx.fillStyle = '#4a5080'
  ctx.font = '10px monospace'
  years.forEach(y => {
    const d = new Date(y, 6, 1)
    if (d.getTime() >= minDate && d.getTime() <= maxDate) {
      ctx.fillText(y, px(d), H - 10)
    }
  })
}

export default function StarTrend({ repo }) {
  const [points, setPoints] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const canvasRef = useRef(null)

  const load = async () => {
    if (!repo) return
    setLoading(true); setError(null)
    try {
      const owner = repo.full_name.split('/')[0]
      const pts = await fetchStarHistory(owner, repo.name)
      setPoints(pts)
    } catch {
      setError('Yüklenemedi')
    }
    setLoading(false)
  }

  useEffect(() => {
    if (points && canvasRef.current) {
      drawChart(canvasRef.current, points)
    }
  }, [points])

  return (
    <div className="glass-strong border border-gh-border/30 rounded-2xl p-4">
      <div className="flex items-center justify-between mb-3">
        <div>
          <span className="text-sm font-semibold text-gh-text">⭐ Star Trendi</span>
          <span className="ml-2 text-xs font-mono text-gh-blue">{repo.name}</span>
        </div>
        {!points && !loading && (
          <button onClick={load}
            className="text-xs text-gh-blue hover:text-gh-text glass border border-gh-blue/30 px-3 py-1.5 rounded-xl transition-all">
            Yükle
          </button>
        )}
      </div>

      {loading && (
        <div className="flex items-center justify-center h-32 text-gh-muted text-sm">
          <svg className="animate-spin w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
          </svg>
          Star geçmişi alınıyor...
        </div>
      )}

      {error && <p className="text-gh-red text-xs text-center py-8">{error}</p>}

      {points && (
        <>
          <canvas ref={canvasRef} width={520} height={180}
            className="w-full h-auto rounded-xl" />
          <p className="text-[10px] text-gh-muted text-center mt-2">
            Tahmini trend ({points.length} örnek nokta)
          </p>
        </>
      )}

      {!points && !loading && !error && (
        <div className="h-24 flex items-center justify-center">
          <p className="text-xs text-gh-muted">Yüklemek için butona bas</p>
        </div>
      )}
    </div>
  )
}
