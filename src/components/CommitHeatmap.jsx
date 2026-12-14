import { useMemo } from 'react'

const DAYS = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt']
const MONTHS = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara']

function getColor(count) {
  if (count === 0) return '#161b22'
  if (count < 2) return '#0e4429'
  if (count < 4) return '#006d32'
  if (count < 7) return '#26a641'
  return '#39d353'
}

export default function CommitHeatmap({ events }) {
  const { weeks, maxCount, totalDays } = useMemo(() => {
    const dayCounts = {}
    events.forEach(e => {
      const d = e.created_at?.slice(0, 10)
      if (d) dayCounts[d] = (dayCounts[d] || 0) + 1
    })

    // build last 52 weeks (364 days)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const startDay = new Date(today)
    startDay.setDate(startDay.getDate() - 363)
    // align to Sunday
    startDay.setDate(startDay.getDate() - startDay.getDay())

    const weeksArr = []
    let cur = new Date(startDay)

    while (cur <= today) {
      const week = []
      for (let d = 0; d < 7; d++) {
        const key = cur.toISOString().slice(0, 10)
        const inRange = cur <= today
        week.push({ date: key, count: inRange ? (dayCounts[key] || 0) : -1, dayObj: new Date(cur) })
        cur.setDate(cur.getDate() + 1)
      }
      weeksArr.push(week)
    }

    const max = Math.max(...Object.values(dayCounts), 1)
    const active = Object.values(dayCounts).filter(v => v > 0).length

    return { weeks: weeksArr, maxCount: max, totalDays: active }
  }, [events])

  const monthLabels = useMemo(() => {
    if (!weeks.length) return []
    const labels = []
    let lastMonth = -1
    weeks.forEach((week, i) => {
      const m = week[0]?.dayObj?.getMonth()
      if (m !== undefined && m !== lastMonth) {
        labels.push({ col: i, label: MONTHS[m] })
        lastMonth = m
      }
    })
    return labels
  }, [weeks])

  if (!events.length) return null

  return (
    <div className="bg-gh-surface border border-gh-border rounded-2xl p-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-gh-text">🗓️ Aktivite Haritası</h3>
        <span className="text-xs text-gh-muted">{totalDays} aktif gün</span>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-max">
          {/* Month labels */}
          <div className="flex mb-1 ml-6">
            {weeks.map((_, i) => {
              const label = monthLabels.find(l => l.col === i)
              return (
                <div key={i} className="w-3 flex-shrink-0 mr-0.5">
                  {label && <span className="text-[9px] text-gh-muted whitespace-nowrap">{label.label}</span>}
                </div>
              )
            })}
          </div>

          <div className="flex gap-0.5">
            {/* Day labels */}
            <div className="flex flex-col gap-0.5 mr-1">
              {DAYS.map((d, i) => (
                <div key={d} className="h-3 flex items-center">
                  <span className="text-[9px] text-gh-muted w-5 text-right">{i % 2 === 1 ? d : ''}</span>
                </div>
              ))}
            </div>

            {/* Grid */}
            {weeks.map((week, wi) => (
              <div key={wi} className="flex flex-col gap-0.5">
                {week.map(({ date, count, dayObj }) => (
                  <div
                    key={date}
                    title={count >= 0 ? `${date}: ${count} event` : ''}
                    className="w-3 h-3 rounded-sm flex-shrink-0 cursor-default"
                    style={{ background: count < 0 ? 'transparent' : getColor(count) }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-1.5 mt-3 text-[10px] text-gh-muted justify-end">
        <span>Az</span>
        {['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'].map(c => (
          <div key={c} className="w-3 h-3 rounded-sm" style={{ background: c }} />
        ))}
        <span>Çok</span>
      </div>

      <p className="text-[10px] text-gh-muted mt-1">* Public event'ler üzerinden yaklaşık gösterim</p>
    </div>
  )
}
