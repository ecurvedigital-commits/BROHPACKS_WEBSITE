import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { CONTACT, PRODUCTS, COLORS } from '../data.js'

export const img = (n) => `/img/${n}.webp`
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))

/* 0..1 progress of a tall section scrolling through the viewport */
export function useScroll() {
  const ref = useRef(null)
  const [p, setP] = useState(0)
  useEffect(() => {
    let frame = 0
    const read = () => {
      frame = 0
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      setP(clamp(-r.top / Math.max(1, r.height - window.innerHeight)))
    }
    const on = () => { frame ||= requestAnimationFrame(read) }
    read()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', on); window.removeEventListener('resize', on) }
  }, [])
  return [ref, p]
}

export function Reveal({ children, className = '', delay = 0, ...rest }) {
  const ref = useRef(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { threshold: 0.12 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${on ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }} {...rest}>{children}</div>
}

/* quote list, kept in localStorage */
const Quote = createContext(null)
export const useQuote = () => useContext(Quote)
export function QuoteProvider({ children }) {
  const [list, setList] = useState(() => {
    try { return JSON.parse(localStorage.getItem('bp-quote')) || [] } catch { return [] }
  })
  useEffect(() => { try { localStorage.setItem('bp-quote', JSON.stringify(list)) } catch { /* storage blocked */ } }, [list])
  const toggle = (slug) => setList((l) => (l.includes(slug) ? l.filter((s) => s !== slug) : [...l, slug]))
  return <Quote.Provider value={{ list, toggle }}>{children}</Quote.Provider>
}

export function AddButton({ slug }) {
  const { list, toggle } = useQuote()
  const has = list.includes(slug)
  return <button type="button" className="btn ghost" aria-pressed={has} onClick={() => toggle(slug)}>{has ? '✓ In quote list' : '+ Add to quote list'}</button>
}

export const Logo = () => (
  <Link to="/" className="logo">
    <img src="/img/logo-mark.png" alt="" />
    <span><b>BROHPACKS</b><small>PRIVATE LIMITED</small></span>
  </Link>
)

export function Header() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const { list } = useQuote()
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 20)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`header ${solid || open ? 'solid' : ''}`}>
      <div className="wrap bar">
        <Logo />
        <nav className={open ? 'open' : ''} onClick={() => setOpen(false)}>
          {[['Products', '/products'], ['Process', '/process'], ['Quality', '/quality'], ['About', '/about'], ['Contact', '/contact']].map(([t, to]) => (
            <NavLink key={to} to={to}>{t}</NavLink>
          ))}
        </nav>
        <div className="bar-right">
          <Link to="/contact" className="quote-pill">Quote list <i>{list.length}</i></Link>
          <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? '✕' : '☰'}</button>
        </div>
      </div>
    </header>
  )
}

export function Loader() {
  const [state, setState] = useState(0)
  useEffect(() => {
    const a = setTimeout(() => setState(1), 900)
    const b = setTimeout(() => setState(2), 1400)
    return () => { clearTimeout(a); clearTimeout(b) }
  }, [])
  if (state === 2) return null
  return (
    <div className={`loader ${state ? 'out' : ''}`} aria-hidden="true">
      <img src="/img/logo-mark.png" alt="" />
      <p>Packing your order…</p>
      <div className="track"><span /></div>
    </div>
  )
}

const BUBBLES = Array.from({ length: 22 }, (_, i) => ({
  left: (i * 47 + 7) % 100, size: 8 + ((i * 29) % 46), dur: 18 + ((i * 7) % 22), delay: -((i * 13) % 30), color: COLORS[i % 6],
}))
export const Bubbles = () => (
  <div className="bubbles" aria-hidden="true">
    {BUBBLES.map((b, i) => <span key={i} style={{ left: `${b.left}%`, width: b.size, height: b.size, animationDuration: `${b.dur}s`, animationDelay: `${b.delay}s`, '--c': b.color }} />)}
  </div>
)

export const Eyebrow = ({ children }) => <p className="eyebrow"><i />{children}</p>

export function WhatsApp() {
  const to = CONTACT.whatsapp
    ? { href: `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent('Hello BROHPACKS, I have a packaging requirement.')}`, target: '_blank', rel: 'noreferrer' }
    : null
  if (!to) return null
  return (
    <a className="whatsapp" aria-label="Chat on WhatsApp" {...to}>
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M3 21l1.6-4.6A9 9 0 1 1 8 19.6L3 21z" /><path d="M9 8c0 4 3 7 7 7l1-2-2.5-1-1 1c-1.5-.5-2.5-1.5-3-3l1-1L10.500 6.500 9 8z" /></svg>
    </a>
  )
}

export function Footer() {
  return (
    <footer>
      <div className="tape" aria-hidden="true"><div>{Array(12).fill('BROHPACKS PRIVATE LIMITED · PRINT TO FINISHED CARTON · ').join('')}</div></div>
      <div className="wrap foot">
        <div>
          <img className="foot-logo" src="/img/logo.png" alt="BROHPACKS" />
          <p>Manufacturer of printed cartons and packaging material: printed, finished and folded on our own machines.</p>
        </div>
        <div><h4>Company</h4>{[['Home', '/'], ['Products', '/products'], ['Process', '/process'], ['Quality', '/quality'], ['About', '/about'], ['Contact', '/contact']].map(([t, to]) => <Link key={to} to={to}>{t}</Link>)}</div>
        <div><h4>Products</h4>{PRODUCTS.map((p) => <Link key={p.slug} to={`/products/${p.slug}`}>{p.title}</Link>)}</div>
        <div>
          <h4>Reach us</h4>
          {CONTACT.address && <p>{CONTACT.address}</p>}
          {CONTACT.phone && <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>{CONTACT.phone}</a>}
          {CONTACT.email && <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>}
          <Link to="/contact">Send a quote request →</Link>
        </div>
      </div>
      <div className="wrap legal">© {new Date().getFullYear()} BROHPACKS Private Limited. All rights reserved.</div>
    </footer>
  )
}
