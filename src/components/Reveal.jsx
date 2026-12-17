import { useEffect, useRef, useState } from 'react'

/* Shared motion helpers. Durations and easing live in styles.css (:root). */

export const STAGGER = 80 // ms between cards inside a grid

const query = '(prefers-reduced-motion: reduce)'

/* true when the visitor asked the OS for less motion; updates live */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setReduced(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return reduced
}

/* [ref, inView]. once=true stops watching after the first hit. */
export function useInView({ once = false, threshold = 0.12, rootMargin = '0px' } = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) { setInView(true); return }
    const io = new IntersectionObserver(([e]) => {
      setInView(e.isIntersecting)
      if (e.isIntersecting && once) io.disconnect()
    }, { threshold, rootMargin })
    io.observe(el)
    return () => io.disconnect()
  }, [once, threshold, rootMargin])
  return [ref, inView]
}

/* Fades and lifts its children in once, when they scroll into view.
   `delay` (ms) staggers cards in a grid. `as` picks the element. */
export function Reveal({ as: Tag = 'div', children, className = '', delay = 0, style, ...rest }) {
  const [ref, inView] = useInView({ once: true, rootMargin: '0px 0px -8% 0px' })
  return (
    <Tag ref={ref} className={`reveal ${inView ? 'in' : ''} ${className}`} style={{ ...style, '--d': `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  )
}
