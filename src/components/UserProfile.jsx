import AnimatedCounter from './AnimatedCounter'

export default function UserProfile({ user }) {
  const stats = [
    { label: 'Repo', value: user.public_repos, color: '#60a5fa' },
    { label: 'Takipçi', value: user.followers, color: '#a78bfa' },
    { label: 'Takip', value: user.following, color: '#22d3ee' },
    { label: 'Gist', value: user.public_gists, color: '#4ade80' },
  ]

  return (
    <div className="glass-strong border border-gh-border/40 rounded-3xl p-6 fade-in">
      <div className="flex flex-col sm:flex-row gap-5 items-start">
        <div className="relative flex-shrink-0">
          <img src={user.avatar_url} alt={user.login}
            className="w-20 h-20 rounded-2xl avatar-ring" />
          {user.hireable && (
            <span className="absolute -bottom-1 -right-1 bg-gh-green text-gh-bg text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-gh-bg">
              HIRE
            </span>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-baseline gap-2 mb-1">
            <h2 className="text-xl font-bold text-gh-text">{user.name || user.login}</h2>
            {user.name && <span className="text-gh-muted text-sm font-mono">@{user.login}</span>}
          </div>
          {user.bio && (
            <p className="text-gh-muted text-sm mb-3 leading-relaxed max-w-lg">{user.bio}</p>
          )}
          <div className="flex flex-wrap gap-4 text-sm text-gh-muted">
            {user.company && (
              <span className="flex items-center gap-1.5 hover:text-gh-text transition-colors">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 16 16"><path d="M1.5 14.25c0 .138.112.25.25.25H4v-1.25a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 .75.75v1.25h2.25a.25.25 0 0 0 .25-.25V1.75a.25.25 0 0 0-.25-.25h-8.5a.25.25 0 0 0-.25.25v12.5zM1.75 0h8.5C11.216 0 12 .784 12 1.75v12.5A1.75 1.75 0 0 1 10.25 16h-8.5A1.75 1.75 0 0 1 0 14.25V1.75C0 .784.784 0 1.75 0z"/></svg>
                {user.company}
              </span>
            )}
            {user.location && (
              <span className="flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 16 16"><path d="M11.536 3.464a5 5 0 0 1 0 7.072L8 14.07l-3.536-3.534a5 5 0 1 1 7.072-7.072zM8 15.5l4.243-4.242a6.5 6.5 0 1 0-8.486 0L8 15.5zm0-6a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/></svg>
                {user.location}
              </span>
            )}
            {user.blog && (
              <a href={user.blog.startsWith('http') ? user.blog : `https://${user.blog}`}
                target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-gh-blue transition-colors">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 16 16"><path d="M7.775 3.275a.75.75 0 0 0 1.06 1.06l1.25-1.25a2 2 0 1 1 2.83 2.83l-2.5 2.5a2 2 0 0 1-2.83 0 .75.75 0 0 0-1.06 1.06 3.5 3.5 0 0 0 4.95 0l2.5-2.5a3.5 3.5 0 0 0-4.95-4.95l-1.25 1.25zm-4.69 9.64a2 2 0 0 1 0-2.83l2.5-2.5a2 2 0 0 1 2.83 0 .75.75 0 0 0 1.06-1.06 3.5 3.5 0 0 0-4.95 0l-2.5 2.5a3.5 3.5 0 0 0 4.95 4.95l1.25-1.25a.75.75 0 0 0-1.06-1.06l-1.25 1.25a2 2 0 0 1-2.83 0z"/></svg>
                Website
              </a>
            )}
            <a href={user.html_url} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-gh-blue transition-colors">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 16 16"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>
              GitHub'da gör
            </a>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5 stagger">
        {stats.map(s => (
          <div key={s.label}
            className="glass border border-gh-border/40 rounded-2xl p-4 text-center card-hover glow-border">
            <div className="text-2xl font-black leading-none mb-1 tabular-nums"
              style={{ color: s.color }}>
              <AnimatedCounter value={s.value ?? 0} duration={1000} />
            </div>
            <div className="text-xs text-gh-muted">{s.label}</div>
          </div>
        ))}
      </div>

      {user.created_at && (
        <div className="mt-4 flex items-center gap-1.5 text-xs text-gh-muted">
          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 16 16"><path d="M4.75 0a.75.75 0 0 1 .75.75V2h5V.75a.75.75 0 0 1 1.5 0V2h1.25c.966 0 1.75.784 1.75 1.75v10.5A1.75 1.75 0 0 1 13.25 16H2.75A1.75 1.75 0 0 1 1 14.25V3.75C1 2.784 1.784 2 2.75 2H4V.75A.75.75 0 0 1 4.75 0zm0 3.5h-2a.25.25 0 0 0-.25.25V6h11V3.75a.25.25 0 0 0-.25-.25H11V5a.75.75 0 0 1-1.5 0V3.5h-5V5a.75.75 0 0 1-1.5 0V3.5z"/></svg>
          Katıldı: {new Date(user.created_at).toLocaleDateString('tr-TR', { year: 'numeric', month: 'long' })}
        </div>
      )}
    </div>
  )
}
