export default function ContribRepos({ repos }) {
  const forks = repos.filter(r => r.fork).slice(0, 6)
  if (!forks.length) return null

  return (
    <div className="bg-gh-surface border border-gh-border rounded-xl p-5 fade-in">
      <div className="flex items-center gap-2 mb-4">
        <i className="ti ti-git-fork text-gh-purple text-base" />
        <h3 className="text-sm font-semibold text-gh-text">Katkı Yapılan Projeler</h3>
        <span className="text-xs text-gh-muted border border-gh-border rounded-full px-2 py-0.5">{repos.filter(r => r.fork).length}</span>
      </div>
      <div className="space-y-3">
        {forks.map(repo => (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3 group"
          >
            <div className="w-7 h-7 rounded-md bg-gh-bg border border-gh-border flex items-center justify-center flex-shrink-0">
              <i className="ti ti-git-fork text-gh-purple text-xs" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gh-blue group-hover:underline truncate">{repo.name}</p>
              {repo.description && (
                <p className="text-xs text-gh-muted mt-0.5 line-clamp-1">{repo.description}</p>
              )}
            </div>
            {repo.language && (
              <span className="text-xs text-gh-muted flex-shrink-0 self-center">{repo.language}</span>
            )}
          </a>
        ))}
      </div>
      <p className="text-xs text-gh-muted mt-4 pt-3 border-t border-gh-border">
        Bu kullanıcı açık kaynak projelere aktif olarak fork yaparak katkıda bulunuyor.
      </p>
    </div>
  )
}
