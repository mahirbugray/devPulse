import { useState, useEffect, useRef } from 'react'
import $ from 'jquery'

export default function SearchBar({ onSearch, loading, large = false }) {
  const [value, setValue] = useState('')
  const btnRef = useRef(null)

  useEffect(() => {
    if (btnRef.current) {
      $(btnRef.current).on('mouseenter', function () {
        $(this).stop(true).animate({ paddingLeft: '28px', paddingRight: '28px' }, 100)
      }).on('mouseleave', function () {
        $(this).stop(true).animate({ paddingLeft: large ? '28px' : '20px', paddingRight: large ? '28px' : '20px' }, 100)
      })
    }
    return () => { if (btnRef.current) $(btnRef.current).off() }
  }, [large])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (value.trim()) onSearch(value.trim())
  }

  return (
    <form onSubmit={handleSubmit} className={`flex gap-2 w-full ${large ? 'search-glow rounded-2xl' : ''}`}>
      <div className="relative flex-1">
        <svg className={`absolute left-3.5 top-1/2 -translate-y-1/2 text-gh-muted pointer-events-none ${large ? 'w-5 h-5' : 'w-4 h-4'}`}
          fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
        </svg>
        <input
          type="text"
          value={value}
          onChange={e => setValue(e.target.value)}
          placeholder={large ? 'GitHub kullanıcı adı gir...' : 'GitHub kullanıcı adı ara...'}
          className={`w-full glass border border-gh-border/50 rounded-xl text-gh-text placeholder-gh-muted focus:outline-none focus:border-gh-blue/50 transition-all font-mono ${
            large ? 'pl-12 pr-4 py-4 text-base' : 'pl-9 pr-4 py-2.5 text-sm'
          }`}
        />
      </div>
      <button
        ref={btnRef}
        type="submit"
        disabled={loading || !value.trim()}
        style={{ paddingLeft: large ? 28 : 20, paddingRight: large ? 28 : 20 }}
        className={`btn-primary text-white rounded-xl font-semibold disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap ${large ? 'py-4 text-base' : 'py-2.5 text-sm'}`}
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
            </svg>
            {large ? 'Aranıyor...' : ''}
          </span>
        ) : 'Ara'}
      </button>
    </form>
  )
}
