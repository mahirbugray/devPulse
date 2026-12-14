import { useEffect, useRef } from 'react'

export function useScrollReveal(className = 'reveal', threshold = 0.12) {
  const containerRef = useRef(null)
  const observerRef = useRef(null)
  const observedRef = useRef(new Set())

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observerRef.current.unobserve(entry.target)
          }
        })
      },
      { threshold }
    )

    const observe = () => {
      const root = containerRef.current || document
      const els = root.querySelectorAll(`.${className}:not(.visible)`)
      els.forEach((el) => {
        if (!observedRef.current.has(el)) {
          observedRef.current.add(el)
          observerRef.current.observe(el)
        }
      })
    }

    observe()

    // watch for new .reveal elements added to DOM
    const mutObs = new MutationObserver(observe)
    mutObs.observe(document.body, { childList: true, subtree: true })

    return () => {
      observerRef.current?.disconnect()
      mutObs.disconnect()
    }
  }, [className, threshold])

  return containerRef
}
