export default function TrendingRepos({ repos }) {
  if (!repos.length) return null

  return (
    <div className="bg-gh-surface border border-gh-border rounded-xl p-5 fade-in">
      <div className="flex items-center gap-2 mb-4">
        <svg className="w-4 h-4 text-gh-orange" fill="currentColor" viewBox="0 0 16 16">
          <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25z"/>
        </svg>
        <h3 className="text-sm font-semibold text-gh-text">Bu Haftanın Trend Repoları</h3>
      </div>
      <div className="space-y-3">
        {repos.map((repo, idx) => (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3 group"
          >
            <span className="text-xs text-gh-muted font-mono w-5 flex-shrink-0 mt-0.5">{idx + 1}</span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-gh-blue text-sm font-medium group-hover:underline truncate">
                  {repo.full_name}
                </span>
                {repo.language && (
                  <span className="text-xs text-gh-muted">{repo.language}</span>
                )}
              </div>
              {repo.description && (
                <p className="text-xs text-gh-muted mt-0.5 line-clamp-1">{repo.description}</p>
              )}
            </div>
            <div className="flex items-center gap-1 text-xs text-gh-muted flex-shrink-0">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 16 16">
                <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25z"/>
              </svg>
              {repo.stargazers_count >= 1000
                ? `${(repo.stargazers_count / 1000).toFixed(1)}k`
                : repo.stargazers_count}
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}
