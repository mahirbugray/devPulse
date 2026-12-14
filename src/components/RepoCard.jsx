const LANG_COLORS = {
  JavaScript: '#f7df1e', TypeScript: '#3178c6', Python: '#3572A5', Java: '#b07219',
  'C#': '#178600', 'C++': '#f34b7d', PHP: '#4F5D95', Ruby: '#701516',
  Go: '#00ADD8', Rust: '#dea584', Swift: '#ffac45', Kotlin: '#A97BFF',
  HTML: '#e34c26', CSS: '#563d7c', Shell: '#89e051', Vue: '#41b883',
  React: '#61dafb', Dart: '#00B4AB', R: '#198CE7',
}

export default function RepoCard({ repo }) {
  const updatedAt = new Date(repo.updated_at)
  const now = new Date()
  const diffDays = Math.floor((now - updatedAt) / (1000 * 60 * 60 * 24))
  const timeAgo = diffDays === 0 ? 'bugün' : diffDays === 1 ? 'dün' : diffDays < 30 ? `${diffDays} gün önce` : diffDays < 365 ? `${Math.floor(diffDays / 30)} ay önce` : `${Math.floor(diffDays / 365)} yıl önce`

  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className="block bg-gh-surface border border-gh-border rounded-xl p-4 card-hover"
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-2 min-w-0">
          <svg className="w-4 h-4 text-gh-muted flex-shrink-0" fill="currentColor" viewBox="0 0 16 16">
            <path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h7A2.5 2.5 0 0 1 14 2.5v10.042a.75.75 0 0 1-1.228.575L8 9.656l-4.772 3.46A.75.75 0 0 1 2 12.543V2.5zm2.5-1a1 1 0 0 0-1 1v9.5l4.25-3.084a.75.75 0 0 1 .88 0L13 12v-9.5a1 1 0 0 0-1-1H4.5z"/>
          </svg>
          <span className="text-gh-blue font-medium text-sm truncate">{repo.name}</span>
        </div>
        {repo.fork && (
          <span className="text-xs text-gh-muted border border-gh-border rounded px-1.5 py-0.5 flex-shrink-0">fork</span>
        )}
      </div>

      {repo.description && (
        <p className="text-gh-muted text-xs mb-3 leading-relaxed line-clamp-2">{repo.description}</p>
      )}

      <div className="flex flex-wrap items-center gap-3 text-xs text-gh-muted mt-auto">
        {repo.language && (
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: LANG_COLORS[repo.language] || '#8b949e' }} />
            {repo.language}
          </span>
        )}
        {repo.stargazers_count > 0 && (
          <span className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 16 16">
              <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25z"/>
            </svg>
            {repo.stargazers_count.toLocaleString()}
          </span>
        )}
        {repo.forks_count > 0 && (
          <span className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 16 16">
              <path d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0zM5 3.25a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0zm6.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5zm-3 8.75a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0z"/>
            </svg>
            {repo.forks_count}
          </span>
        )}
        <span className="ml-auto">{timeAgo}</span>
      </div>
    </a>
  )
}
