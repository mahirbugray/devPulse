import { useEffect, useState } from 'react'

export default function ScoreGauge({ score, grade }) {
  const [animated, setAnimated] = useState(0)

  useEffect(() => {
    const start = Date.now()
    const duration = 1400
    const raf = (ts) => {
      const elapsed = Date.now() - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setAnimated(Math.round(score * eased))
      if (progress < 1) requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)
  }, [score])

  const SIZE = 96
  const STROKE = 7
  const R = (SIZE - STROKE) / 2
  const C = 2 * Math.PI * R
  // arc: 270 degrees (from -225deg to 45deg)
  const ARC = C * 0.75
  const offset = ARC - (animated / 100) * ARC

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: SIZE, height: SIZE }}>
        <svg width={SIZE} height={SIZE} className="-rotate-[135deg]">
          {/* Track */}
          <circle
            cx={SIZE / 2} cy={SIZE / 2} r={R}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={`${ARC} ${C - ARC}`}
          />
          {/* Progress */}
          <circle
            cx={SIZE / 2} cy={SIZE / 2} r={R}
            fill="none"
            stroke={grade.color}
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={`${ARC} ${C - ARC}`}
            strokeDashoffset={offset}
            style={{
              filter: `drop-shadow(0 0 6px ${grade.color}80)`,
              transition: 'stroke-dashoffset 0.05s linear',
            }}
          />
        </svg>
        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-black leading-none" style={{ color: grade.color }}>
            {grade.grade}
          </span>
          <span className="text-[10px] text-gh-muted font-mono mt-0.5">{animated}/100</span>
        </div>
      </div>
    </div>
  )
}
