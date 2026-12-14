const EVENT_ICONS = {
  PushEvent: (
    <svg className="w-4 h-4 text-gh-green" fill="currentColor" viewBox="0 0 16 16">
      <path d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0z"/>
    </svg>
  ),
  CreateEvent: (
    <svg className="w-4 h-4 text-gh-purple" fill="currentColor" viewBox="0 0 16 16">
      <path d="M7.75 2a.75.75 0 0 1 .75.75V7h4.25a.75.75 0 0 1 0 1.5H8.5v4.25a.75.75 0 0 1-1.5 0V8.5H2.75a.75.75 0 0 1 0-1.5H7V2.75A.75.75 0 0 1 7.75 2z"/>
    </svg>
  ),
  PullRequestEvent: (
    <svg className="w-4 h-4 text-gh-blue" fill="currentColor" viewBox="0 0 16 16">
      <path d="M1.5 3.25a2.25 2.25 0 1 1 3 2.122v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.25 2.25 0 0 1 1.5 3.25zm5.677-.177L9.573.677A.25.25 0 0 1 10 .854V2.5h1A2.5 2.5 0 0 1 13.5 5v5.628a2.251 2.251 0 1 1-1.5 0V5a1 1 0 0 0-1-1h-1v1.646a.25.25 0 0 1-.427.177L7.177 3.427a.25.25 0 0 1 0-.354z"/>
    </svg>
  ),
}

const EVENT_LABELS = {
  PushEvent: (e) => `${e.repo?.name} reposuna push`,
  CreateEvent: (e) => `${e.payload?.ref_type} oluşturdu: ${e.payload?.ref || e.repo?.name}`,
  PullRequestEvent: (e) => `Pull request ${e.payload?.action}: ${e.repo?.name}`,
}

export default function ActivityFeed({ events }) {
  if (!events.length) return null

  return (
    <div className="bg-gh-surface border border-gh-border rounded-xl p-5 fade-in">
      <div className="flex items-center gap-2 mb-4">
        <svg className="w-4 h-4 text-gh-blue" fill="currentColor" viewBox="0 0 16 16">
          <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0zM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0zm4.879-2.773 4.264 2.559a.25.25 0 0 1 0 .428l-4.264 2.559A.25.25 0 0 1 6 10.559V5.442a.25.25 0 0 1 .379-.215z"/>
        </svg>
        <h3 className="text-sm font-semibold text-gh-text">Son Aktiviteler</h3>
      </div>
      <div className="space-y-3">
        {events.map((event, i) => {
          const label = EVENT_LABELS[event.type]?.(event) || event.type.replace('Event', '')
          const time = new Date(event.created_at)
          const timeStr = time.toLocaleDateString('tr-TR', { month: 'short', day: 'numeric' })
          return (
            <div key={i} className="flex items-start gap-3">
              <div className="mt-0.5 flex-shrink-0">
                {EVENT_ICONS[event.type] || <span className="w-4 h-4 block" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gh-text truncate">{label}</p>
              </div>
              <span className="text-xs text-gh-muted flex-shrink-0">{timeStr}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
