const LANG_COLORS = {
  JavaScript: '#f1e05a', TypeScript: '#3178c6', Python: '#3572A5',
  Java: '#b07219', 'C++': '#f34b7d', C: '#555555', 'C#': '#178600',
  Go: '#00ADD8', Rust: '#dea584', Ruby: '#701516', PHP: '#4F5D95',
  Swift: '#F05138', Kotlin: '#A97BFF', Dart: '#00B4AB', Vue: '#41b883',
  HTML: '#e34c26', CSS: '#563d7c', Shell: '#89e051', Dockerfile: '#384d54',
  R: '#198ce7', Scala: '#c22d40', Haskell: '#5e5086',
}

export default function LanguageEvolution({ repos }) {
  const withYear = repos.filter(r => r.language && r.created_at)

  if (withYear.length < 3) return null

  const byYear = {}
  withYear.forEach(r => {
    const year = new Date(r.created_at).getFullYear()
    if (!byYear[year]) byYear[year] = {}
    byYear[year][r.language] = (byYear[year][r.language] || 0) + 1
  })

  const years = Object.keys(byYear).sort()
  if (years.length < 2) return null

  // top lang per year
  const timeline = years.map(yr => {
    const langs = byYear[yr]
    const top = Object.entries(langs).sort((a, b) => b[1] - a[1]).slice(0, 3)
    return { year: yr, langs: top }
  })

  // all langs across time (for legend)
  const allLangs = [...new Set(withYear.map(r => r.language))]

  return (
    <div className="bg-gh-surface border border-gh-border rounded-2xl p-5">
      <h3 className="text-sm font-semibold text-gh-text mb-4">📈 Dil Evrimi</h3>

      <div className="relative">
        {/* vertical line */}
        <div className="absolute left-14 top-0 bottom-0 w-px bg-gh-border" />

        <div className="space-y-3">
          {timeline.map(({ year, langs }) => (
            <div key={year} className="flex items-start gap-3">
              <span className="text-xs text-gh-muted font-mono w-11 text-right flex-shrink-0 pt-1">{year}</span>
              <div className="relative flex items-start gap-2 pl-4">
                <div className="absolute left-0 top-2 w-2 h-2 rounded-full border-2 border-gh-bg"
                  style={{ background: LANG_COLORS[langs[0]?.[0]] || '#58a6ff' }} />
                <div className="flex flex-wrap gap-1.5">
                  {langs.map(([lang, count]) => (
                    <div key={lang} className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full border"
                      style={{
                        color: LANG_COLORS[lang] || '#8b949e',
                        borderColor: (LANG_COLORS[lang] || '#8b949e') + '40',
                        background: (LANG_COLORS[lang] || '#8b949e') + '12',
                      }}>
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: LANG_COLORS[lang] || '#8b949e' }} />
                      {lang}
                      {count > 1 && <span className="text-[10px] opacity-70">×{count}</span>}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="text-xs text-gh-muted mt-4">{allLangs.length} farklı dil • {withYear.length} repo analiz edildi</p>
    </div>
  )
}
