import { useRef, useState } from 'react'
import { calcScore, getGrade, calcDNA, calcImpact } from '../utils/scores'

const COLORS = ['#60a5fa', '#a78bfa', '#22d3ee', '#4ade80', '#fb923c', '#f472b6', '#fbbf24', '#f87171']

function getLangs(repos) {
  const counts = {}
  repos.forEach(r => { if (r.language) counts[r.language] = (counts[r.language] || 0) + 1 })
  return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5)
}

async function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = url
  })
}

function wrapText(ctx, text, x, y, maxW, lineH) {
  if (!text) return y
  const words = text.split(' ')
  let line = ''
  for (const word of words) {
    const test = line ? `${line} ${word}` : word
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, y)
      line = word
      y += lineH
    } else {
      line = test
    }
  }
  if (line) ctx.fillText(line, x, y)
  return y + lineH
}

export default function DevCard({ user, repos, events }) {
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const generate = async () => {
    setLoading(true)
    try {
      const W = 760, H = 400
      const canvas = document.createElement('canvas')
      canvas.width = W * 2; canvas.height = H * 2
      const ctx = canvas.getContext('2d')
      ctx.scale(2, 2)

      // Background
      const bg = ctx.createLinearGradient(0, 0, W, H)
      bg.addColorStop(0, '#07071a')
      bg.addColorStop(1, '#0f0f2d')
      ctx.fillStyle = bg
      ctx.roundRect(0, 0, W, H, 20)
      ctx.fill()

      // Grid dots subtle
      ctx.fillStyle = 'rgba(96,165,250,0.04)'
      for (let x = 20; x < W; x += 24) {
        for (let y = 20; y < H; y += 24) {
          ctx.beginPath(); ctx.arc(x, y, 1, 0, Math.PI * 2); ctx.fill()
        }
      }

      // Top glow
      const glow = ctx.createRadialGradient(W * 0.3, 0, 0, W * 0.3, 0, 300)
      glow.addColorStop(0, 'rgba(96,165,250,0.12)')
      glow.addColorStop(1, 'transparent')
      ctx.fillStyle = glow
      ctx.fillRect(0, 0, W, H)

      // Avatar
      let avatarImg = null
      try { avatarImg = await loadImage(user.avatar_url) } catch {}
      const AX = 44, AY = 44, AW = 88, AH = 88
      ctx.save()
      ctx.beginPath()
      ctx.roundRect(AX, AY, AW, AH, 16)
      ctx.clip()
      if (avatarImg) ctx.drawImage(avatarImg, AX, AY, AW, AH)
      else { ctx.fillStyle = '#1e1e4a'; ctx.fill() }
      ctx.restore()

      // Avatar ring
      ctx.strokeStyle = 'rgba(96,165,250,0.5)'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.roundRect(AX - 2, AY - 2, AW + 4, AH + 4, 18)
      ctx.stroke()

      // Name
      ctx.font = 'bold 22px Inter, sans-serif'
      ctx.fillStyle = '#e2e8f8'
      ctx.fillText(user.name || user.login, 148, 68)

      // Username
      ctx.font = '14px "JetBrains Mono", monospace'
      ctx.fillStyle = '#7b82b0'
      ctx.fillText(`@${user.login}`, 148, 90)

      // Bio
      if (user.bio) {
        ctx.font = '12px Inter, sans-serif'
        ctx.fillStyle = '#7b82b0'
        wrapText(ctx, user.bio, 148, 112, 320, 18)
      }

      // Divider
      ctx.strokeStyle = 'rgba(30,30,74,0.8)'
      ctx.lineWidth = 1
      ctx.beginPath(); ctx.moveTo(44, 148); ctx.lineTo(W - 44, 148); ctx.stroke()

      // ── Stats row ──
      const score = calcScore(user, repos, events)
      const grade = getGrade(score)
      const dna = calcDNA(repos)
      const impact = calcImpact(repos)
      const langs = getLangs(repos)

      const statsY = 170
      const statItems = [
        { label: 'Dev Score', value: `${score}`, sub: grade.label, color: '#60a5fa' },
        { label: 'Dev DNA', value: dna.icon, sub: dna.type, color: '#a78bfa' },
        { label: 'Repos', value: String(user.public_repos), sub: 'public', color: '#4ade80' },
        { label: 'Takipçi', value: impact.total >= 1000 ? `${(impact.total/1000).toFixed(1)}k` : String(user.followers), sub: 'followers', color: '#22d3ee' },
        { label: 'Toplam Etki', value: impact.total >= 1000 ? `${(impact.total/1000).toFixed(1)}k` : String(impact.total), sub: '⭐+🍴', color: '#fb923c' },
      ]

      const colW = (W - 88) / statItems.length
      statItems.forEach(({ label, value, sub, color }, i) => {
        const cx = 44 + colW * i + colW / 2
        ctx.font = 'bold 20px Inter, sans-serif'
        ctx.fillStyle = color
        ctx.textAlign = 'center'
        ctx.fillText(value, cx, statsY + 22)
        ctx.font = '10px Inter, sans-serif'
        ctx.fillStyle = '#7b82b0'
        ctx.fillText(label.toUpperCase(), cx, statsY + 38)
        ctx.fillStyle = '#4a5080'
        ctx.fillText(sub, cx, statsY + 52)
      })
      ctx.textAlign = 'left'

      // ── Language bars ──
      if (langs.length) {
        const barY = 240, barH = 8, barW = W - 88
        const total = langs.reduce((s, [, c]) => s + c, 0)
        let bx = 44

        ctx.font = '11px Inter, sans-serif'
        ctx.fillStyle = '#7b82b0'
        ctx.fillText('Diller', 44, barY - 10)

        langs.forEach(([lang, count], i) => {
          const w = (count / total) * barW
          ctx.beginPath()
          ctx.roundRect(bx, barY, w - 2, barH, 4)
          ctx.fillStyle = COLORS[i % COLORS.length]
          ctx.fill()
          bx += w
        })

        // Legend
        let lx = 44
        langs.forEach(([lang], i) => {
          ctx.beginPath(); ctx.arc(lx + 5, barY + 24, 4, 0, Math.PI * 2)
          ctx.fillStyle = COLORS[i % COLORS.length]; ctx.fill()
          ctx.font = '11px Inter, sans-serif'
          ctx.fillStyle = '#7b82b0'
          ctx.fillText(lang, lx + 14, barY + 28)
          lx += ctx.measureText(lang).width + 28
        })
      }

      // ── Join date ──
      const joined = new Date(user.created_at).getFullYear()
      ctx.font = '11px Inter, sans-serif'
      ctx.fillStyle = '#4a5080'
      ctx.fillText(`GitHub'a ${joined}'de katıldı`, 44, H - 50)

      // ── DevPulse branding ──
      ctx.font = 'bold 13px Inter, sans-serif'
      ctx.fillStyle = '#60a5fa'
      ctx.textAlign = 'right'
      ctx.fillText('DevPulse', W - 44, H - 50)
      ctx.font = '10px Inter, sans-serif'
      ctx.fillStyle = '#4a5080'
      ctx.fillText('github developer dashboard', W - 44, H - 34)
      ctx.textAlign = 'left'

      // Bottom border glow
      const lineGrad = ctx.createLinearGradient(44, 0, W - 44, 0)
      lineGrad.addColorStop(0, 'transparent')
      lineGrad.addColorStop(0.3, '#60a5fa')
      lineGrad.addColorStop(0.7, '#a78bfa')
      lineGrad.addColorStop(1, 'transparent')
      ctx.strokeStyle = lineGrad
      ctx.lineWidth = 1.5
      ctx.beginPath(); ctx.moveTo(44, H - 20); ctx.lineTo(W - 44, H - 20); ctx.stroke()

      // Download
      const link = document.createElement('a')
      link.download = `devpulse-${user.login}.png`
      link.href = canvas.toDataURL('image/png')
      link.click()
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (e) {
      console.error(e)
    }
    setLoading(false)
  }

  return (
    <button onClick={generate} disabled={loading}
      className="flex items-center gap-2 glass border border-gh-border/30 hover:border-gh-blue/40 hover:bg-gh-blue/5 text-gh-muted hover:text-gh-text rounded-xl px-3 py-2 text-xs font-medium transition-all ripple">
      {loading ? (
        <svg className="animate-spin w-3.5 h-3.5" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
        </svg>
      ) : copied ? (
        <svg className="w-3.5 h-3.5 text-gh-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      ) : (
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
      )}
      {copied ? 'İndirildi!' : 'Kart İndir'}
    </button>
  )
}
