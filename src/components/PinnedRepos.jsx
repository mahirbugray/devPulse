// Shows top 6 repos by stars as "featured" (GitHub GraphQL is needed for real pins — REST fallback)
export default function PinnedRepos({ repos }) {
  if (!repos.length) return null

  const featured = [...repos]
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 6)

  const LANG_COLORS = {
    JavaScript: '#f1e05a', TypeScript: '#3178c6', Python: '#3572A5',
    Java: '#b07219', 'C++': '#f34b7d', C: '#555555', 'C#': '#178600',
    Go: '#00ADD8', Rust: '#dea584', Ruby: '#701516', PHP: '#4F5D95',
    Swift: '#F05138', Kotlin: '#A97BFF', Dart: '#00B4AB', Vue: '#41b883',
    HTML: '#e34c26', CSS: '#563d7c',
  }

  return (
    <div className="bg-gh-surface border border-gh-border rounded-2xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-sm font-semibold text-gh-text">📌 Öne Çıkan Repolar</span>
        <span className="text-xs text-gh-muted">(yıldıza göre)</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {featured.map(r => (
          <a key={r.id} href={r.html_url} target="_blank" rel="noopener noreferrer"
            className="group flex flex-col gap-1.5 bg-gh-bg border border-gh-border hover:border-gh-blue/40 rounded-xl p-3 transition-all">
            <div className="flex items-start justify-between gap-1">
              <span className="text-xs font-semibold text-gh-blue group-hover:underline truncate">{r.name}</span>
              {r.fork && <span className="text-[9px] text-gh-muted border border-gh-border rounded px-1 flex-shrink-0">fork</span>}
            </div>
            {r.description && (
              <p className="text-[11px] text-gh-muted leading-snug line-clamp-2">{r.description}</p>
            )}
            <div className="flex items-center gap-3 text-[11px] text-gh-muted mt-auto">
              {r.language && (
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full"
                    style={{ background: LANG_COLORS[r.language] || '#8b949e' }} />
                  {r.language}
                </span>
              )}
              {r.stargazers_count > 0 && (
                <span className="flex items-center gap-0.5">
                  ⭐ {r.stargazers_count >= 1000
                    ? `${(r.stargazers_count / 1000).toFixed(1)}k`
                    : r.stargazers_count}
                </span>
              )}
              {r.forks_count > 0 && (
                <span className="flex items-center gap-0.5">🍴 {r.forks_count}</span>
              )}
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}
