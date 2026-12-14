import { Radar } from 'react-chartjs-2'
import {
  Chart as ChartJS, RadialLinearScale, PointElement,
  LineElement, Filler, Tooltip,
} from 'chart.js'
import { calcRadarData } from '../utils/scores'

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip)

const LABELS = ['Üretkenlik', 'Etki', 'Çeşitlilik', 'Aktiflik', 'İşbirliği', 'Deneyim']

export default function DevRadarChart({ user, repos, events }) {
  const values = calcRadarData(user, repos, events)

  const data = {
    labels: LABELS,
    datasets: [{
      label: user.login,
      data: values,
      backgroundColor: 'rgba(88,166,255,0.15)',
      borderColor: '#58a6ff',
      borderWidth: 2,
      pointBackgroundColor: '#58a6ff',
      pointBorderColor: '#0d1117',
      pointBorderWidth: 2,
      pointRadius: 4,
    }],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      r: {
        min: 0,
        max: 100,
        ticks: { display: false, stepSize: 25 },
        grid: { color: '#30363d' },
        angleLines: { color: '#30363d' },
        pointLabels: {
          color: '#8b949e',
          font: { size: 11 },
        },
      },
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#161b22',
        borderColor: '#30363d',
        borderWidth: 1,
        titleColor: '#e6edf3',
        bodyColor: '#8b949e',
        callbacks: {
          label: (ctx) => ` ${ctx.label}: ${ctx.raw}/100`,
        },
      },
    },
  }

  return (
    <div className="bg-gh-surface border border-gh-border rounded-xl p-5 fade-in">
      <h3 className="text-sm font-semibold text-gh-text mb-4">Yetenek Radar Grafiği</h3>
      <div className="h-52">
        <Radar data={data} options={options} />
      </div>
    </div>
  )
}
