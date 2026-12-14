import { useEffect, useState } from 'react'

const PHRASES = [
  'Developer profilini analiz et',
  'Kariyer yolculuğunu keşfet',
  'Topluluk etkini ölç',
  'Kod DNA\'nı öğren',
  'Dünya genelinde karşılaştır',
]

export default function TypeWriter() {
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)
  const [blink, setBlink] = useState(true)

  useEffect(() => {
    const phrase = PHRASES[phraseIdx]

    if (!deleting && displayed.length < phrase.length) {
      const t = setTimeout(() => setDisplayed(phrase.slice(0, displayed.length + 1)), 55)
      return () => clearTimeout(t)
    }
    if (!deleting && displayed.length === phrase.length) {
      const t = setTimeout(() => setDeleting(true), 1800)
      return () => clearTimeout(t)
    }
    if (deleting && displayed.length > 0) {
      const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 28)
      return () => clearTimeout(t)
    }
    if (deleting && displayed.length === 0) {
      setDeleting(false)
      setPhraseIdx((phraseIdx + 1) % PHRASES.length)
    }
  }, [displayed, deleting, phraseIdx])

  useEffect(() => {
    const t = setInterval(() => setBlink(b => !b), 530)
    return () => clearInterval(t)
  }, [])

  return (
    <span className="font-mono text-gh-blue">
      {displayed}
      <span style={{ opacity: blink ? 1 : 0, transition: 'opacity 0.1s' }}>|</span>
    </span>
  )
}
