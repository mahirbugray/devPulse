import { Doughnut } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'

ChartJS.register(ArcElement, Tooltip, Legend)

const COLORS = [
  '#58a6ff', '#3fb950', '#a371f7', '#f0883e',
  '#f85149', '#d29922', '#79c0ff', '#56d364',
]

export default function LanguageChart({ languages }) {
  if (!languages.length) return null

  const data = {
    labels: languages.map(l => l.name),
    datasets: [{
      data: languages.map(l => l.count),
      backgroundColor: COLORS.slice(0, languages.length),
      borderColor: '#0d1117',
      borderWidth: 3,
      hoverBorderWidth: 0,
    }],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '72%',
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#161b22',
        borderColor: '#30363d',
        borderWidth: 1,
        titleColor: '#e6edf3',
        bodyColor: '#8b949e',
        padding: 10,
        callbacks: {
          label: (ctx) => {
            const total = ctx.dataset.data.reduce((a, b) => a + b, 0)
            const pct = ((ctx.parsed / total) * 100).toFixed(1)
            return ` ${ctx.label}: ${pct}%`
          },
        },
      },
    },
  }

  const total = languages.reduce((a, b) => a + b.count, 0)

  return (
    <div className="bg-gh-surface border border-gh-border rounded-xl p-5 fade-in">
      <h3 className="text-sm font-semibold text-gh-text mb-4">Dil Dağılımı</h3>
      <div className="flex gap-6 items-center">
        <div className="relative w-32 h-32 flex-shrink-0">
          <Doughnut data={data} options={options} />
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-xl font-bold text-gh-text">{languages.length}</span>
            <span className="text-xs text-gh-muted">dil</span>
          </div>
        </div>
        <div className="flex-1 space-y-2 min-w-0">
          {languages.map((lang, i) => {
            const pct = ((lang.count / total) * 100).toFixed(1)
            return (
              <div key={lang.name} className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: COLORS[i] }} />
                <span className="text-xs text-gh-text flex-1 truncate">{lang.name}</span>
                <span className="text-xs text-gh-muted ml-auto">{pct}%</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
