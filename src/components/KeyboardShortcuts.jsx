import { useState, useEffect } from 'react'

const SHORTCUTS = [
  { keys: ['Ctrl', 'K'], desc: 'Aramaya odaklan' },
  { keys: ['/'], desc: 'Aramaya odaklan' },
  { keys: ['Esc'], desc: 'Aramayı / modalı kapat' },
  { keys: ['?'], desc: 'Kısayollar paneli' },
  { keys: ['Enter'], desc: 'Aramayı gönder' },
  { keys: ['1'], desc: 'Ana Sayfa sekmesi' },
  { keys: ['2'], desc: 'Keşfet sekmesi' },
  { keys: ['3'], desc: 'Karşılaştır sekmesi' },
]

export default function KeyboardShortcuts({ onTabChange }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handler = (e) => {
      if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA') return
      if (e.key === '?') { e.preventDefault(); setOpen(v => !v) }
      if (e.key === 'Escape') setOpen(false)
      if (e.key === '1') { e.preventDefault(); onTabChange('home') }
      if (e.key === '2') { e.preventDefault(); onTabChange('explore') }
      if (e.key === '3') { e.preventDefault(); onTabChange('compare') }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onTabChange])

  if (!open) return null

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center"
         onClick={() => setOpen(false)}>
      <div className="glass-strong border border-gh-border/40 rounded-3xl p-6 max-w-sm w-full mx-4 shadow-card"
           onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="font-bold text-gh-text">Klavye Kısayolları</h3>
            <p className="text-xs text-gh-muted mt-0.5">Hızlı navigasyon için</p>
          </div>
          <button onClick={() => setOpen(false)}
            className="text-gh-muted hover:text-gh-text transition-colors glass border border-gh-border/30 rounded-xl p-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-2">
          {SHORTCUTS.map(({ keys, desc }) => (
            <div key={desc} className="flex items-center justify-between py-2 border-b border-gh-border/10 last:border-0">
              <span className="text-sm text-gh-muted">{desc}</span>
              <div className="flex items-center gap-1">
                {keys.map((k, i) => (
                  <span key={i}>
                    <kbd className="inline-flex items-center px-2 py-0.5 rounded-lg glass border border-gh-border/40 text-xs font-mono text-gh-text">
                      {k}
                    </kbd>
                    {i < keys.length - 1 && <span className="text-gh-muted text-xs mx-0.5">+</span>}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-gh-muted mt-4">
          <kbd className="px-1.5 py-0.5 rounded glass border border-gh-border/30 text-xs font-mono">?</kbd> tuşuna tekrar bas veya dışarı tıkla
        </p>
      </div>
    </div>
  )
}
