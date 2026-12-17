import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { PRODUCTS, MACHINES, STEPS, LINE, TESTS, WHY, INDUSTRIES, GALLERY, CLIENTS, LAYERS, CONTACT, COLORS } from '../data.js'
import { useScroll, clamp, Img, Reveal, STAGGER, useReducedMotion, Eyebrow, AddButton, useQuote, AiPhoto } from './common.jsx'
import { Box3D, ProductArt, LineShape } from './art.jsx'

/* the entrance waits for the loader on the first visit only */
let heroFirstLoad = true

export function Hero() {
  const [ref, p] = useScroll()
  const [delay] = useState(() => (heroFirstLoad ? 1000 : 100))
  useEffect(() => { heroFirstLoad = false }, [])
  const fade = clamp(1 - p / 0.2)
  const move = clamp(p / 0.3)
  // the box opens with scroll, or straight away on a click / tap
  const [tap, setTap] = useState(0)
  const [tween, setTween] = useState(false)
  useEffect(() => {
    if (!tween) return
    const t = setTimeout(() => setTween(false), 1300)
    return () => clearTimeout(t)
  }, [tween, tap])
  const toggleBox = () => { setTween(true); setTap((v) => (v ? 0 : 1)) }
  const open = Math.max(clamp((p - 0.25) / 0.3), tap)
  const rise = Math.max(clamp((p - 0.52) / 0.38), tap)
  return (
    <section ref={ref} className="hero" style={{ '--hero-delay': `${delay}ms` }}>
      <div className="hero-stick">
        <div className="wrap hero-grid">
          <div className="hero-copy" style={{ opacity: fade, transform: `translateY(${(fade - 1) * 60}px)`, pointerEvents: fade < 0.2 ? 'none' : 'auto' }}>
            <Eyebrow>Manufacturer · Printing · Finishing · Folding</Eyebrow>
            <h1>Packaging<br />that <em>carries</em><br />your brand.</h1>
            <p className="lead">Printed cartons, folding cartons, laminated and foil-stamped packs, made from blank sheet to finished carton on our own machines.</p>
            <div className="btns"><Link to="/contact" className="btn tape-btn">Request a quote →</Link><Link to="/products" className="btn ghost">Explore products</Link></div>
          </div>
          <div className="scene" style={{ '--move': move }}>
            <div className="float">
              <Box3D open={open} ry={-32 + move * 14} rx={-22 - open * 6} skin="kraft" className={tween ? 'tween' : ''}>
                {PRODUCTS.map((s, i) => {
                  const k = clamp(rise * 2 - i * 0.18)
                  return (
                    <div key={s.slug} className="insert" style={{ '--c': COLORS[i], '--i': i, transform: `translate3d(${(i - 2.5) * k * 18}px, ${18 - k * (175 - i * 8)}px, ${80 - i * 30}px) rotateZ(${(i - 2.5) * k * 1.5}deg)`, opacity: open }}>
                      <small>0{i + 1}</small><b>{s.short}</b>
                    </div>
                  )
                })}
              </Box3D>
            </div>
            <div className="shadow" />
            <button type="button" className="box-hit" aria-pressed={!!tap} aria-label={tap ? 'Close the box' : 'Open the box'} onClick={toggleBox} />
          </div>
        </div>
        <div className="scroll-hint" style={{ opacity: fade }}>CLICK THE BOX OR SCROLL TO OPEN<i /></div>
      </div>
    </section>
  )
}

export function Sheets() {
  return (
    <section className="wrap sheets" aria-label="Product lines">
      {PRODUCTS.map((p, i) => (
        <article key={p.slug} className="sheet" style={{ '--c': COLORS[i], top: 84 + i * 8 }}>
          <div className="sheet-art"><span className="tag">{p.tag}</span>{p.photo ? <AiPhoto name={p.photo} alt={`${p.title} example`} /> : <ProductArt kind={p.art} />}</div>
          <Reveal className="sheet-body">
            <p className="count"><i /> SHEET 0{i + 1} / 06</p>
            <h3>{p.title}</h3>
            <p>{p.line}</p>
            <ul className="dots">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
            <dl className="specs"><div><dt>Size</dt><dd>{p.size}</dd></div><div><dt>Finish</dt><dd>{p.finish}</dd></div><div><dt>Made on</dt><dd>{p.machine}</dd></div></dl>
            <div className="btns"><Link to={`/products/${p.slug}`} className="btn tape-btn">View details →</Link><AddButton slug={p.slug} /></div>
          </Reveal>
        </article>
      ))}
    </section>
  )
}

export function Head({ eyebrow, title, children, center }) {
  return (
    <Reveal className={`head ${center ? 'center' : ''}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {children && <p className="lead">{children}</p>}
    </Reveal>
  )
}

/* the line fills up to a mark at 60% of the screen; each stop turns active as the line reaches it */
function useRoad() {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const [road, setRoad] = useState({ fill: 0, active: 0 })
  useEffect(() => {
    if (reduced) { setRoad({ fill: 1, active: STEPS.length }); return }
    let frame = 0
    const read = () => {
      frame = 0
      const el = ref.current
      if (!el) return
      const y = window.innerHeight * 0.6 - el.getBoundingClientRect().top
      const active = [...el.querySelectorAll('.stop')].filter((s) => s.offsetTop + s.offsetHeight / 2 <= y).length
      setRoad((r) => {
        const fill = clamp(y / el.offsetHeight)
        return Math.abs(r.fill - fill) < 0.001 && r.active === active ? r : { fill, active }
      })
    }
    const on = () => { frame ||= requestAnimationFrame(read) }
    read()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', on); window.removeEventListener('resize', on) }
  }, [reduced])
  return [ref, road]
}

export function ProcessRoad({ link = true }) {
  const [ref, road] = useRoad()
  return (
    <section className="sec wrap">
      <Head eyebrow="Manufacturing process" title="From blank sheet to finished carton.">Every pack starts in our store and moves through five stages under one roof.</Head>
      {link && <Link to="/process" className="btn ghost">Full process →</Link>}
      <div className="road" ref={ref}>
        <div className="road-line" aria-hidden="true"><span style={{ '--p': road.fill }} /></div>
        {STEPS.map((s, i) => (
          <Reveal key={s.title} className={`stop ${i % 2 ? 'right' : ''} ${i < road.active ? 'active' : ''}`} style={{ '--c': COLORS[i] }}>
            <b className="pin">0{i + 1}</b>
            <div className="card"><small>STEP 0{i + 1} · {s.label}</small><h3>{s.title}</h3><p>{s.text}</p></div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function ProductionLine() {
  const [ref, p] = useScroll()
  const n = LINE.length
  const pos = p * (n - 1)
  const step = Math.round(pos)
  const jump = (i) => {
    const el = ref.current
    const top = el.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + (i / (n - 1)) * (el.offsetHeight - window.innerHeight), behavior: 'smooth' })
  }
  return (
    <>
      <section className="sec wrap tight"><Head eyebrow="On the production line" title="Watch a box being made.">Follow one sheet of board through the plant. Scroll to run the line.</Head></section>
      <section className="line" ref={ref}>
        <div className="line-stick">
          <div className="belt" style={{ backgroundPositionX: `${-p * 2400}px` }} />
          <div className="world" style={{ transform: `translateX(${-pos * 100}%)` }}>
            {LINE.map((s, i) => (
              <div className="station" key={s.title} style={{ '--c': COLORS[i % 6] }}>
                <div className="step card"><small>STEP 0{i + 1} / 0{n} · {s.tag}</small><h3>{s.title}</h3><p>{s.text}</p>
                  {i === n - 1 && <div className="btns"><Link to="/products" className="btn tape-btn">See products</Link><Link to="/contact" className="btn ghost">Get a quote</Link></div>}
                </div>
                <figure className="machine"><figcaption><i /> 0{i + 1} · {s.tag}</figcaption><Img name={s.ai || s.img} alt={s.title} />{s.ai && <small className="ai-tag">Illustrative image</small>}</figure>
                <LineShape shape={s.shape} />
              </div>
            ))}
          </div>
          <div className="line-nav">
            {LINE.map((s, i) => <button type="button" key={s.tag} aria-label={s.tag} className={i === step ? 'on' : ''} style={{ '--c': COLORS[i % 6] }} onClick={() => jump(i)}><i>0{i + 1}</i><span>{s.tag}</span></button>)}
          </div>
        </div>
      </section>
    </>
  )
}

/* Each box card gets its own outside print and its own contents, which rise
   out of the box when it is opened. Order matches PRODUCTS. */
const BOX_LOOKS = [
  { skin: 'kraft', variant: '', brand: true, items: ['skincare', 'tea', 'pharma'] }, // Product cartons
  { skin: 'stripe', variant: 'white', brand: false, items: ['blank', 'blank', 'tuck'] }, // Folding cartons
  { skin: 'cmyk', variant: 'white', brand: false, items: ['cmyk-a', 'cmyk-b', 'cmyk-c'] }, // Printed boxes
  { skin: 'gloss', variant: 'dark', brand: false, items: ['gloss-navy', 'gloss-green'] }, // Laminated packs
  { skin: 'foil', variant: 'dark', brand: false, items: ['foil-black', 'foil-maroon'] }, // Foil-stamped packs
  { skin: 'window', variant: '', brand: false, items: ['hex', 'window', 'hanger'] }, // Die-cut shapes
]

export function BoxTypes() {
  const [open, setOpen] = useState(null)
  return (
    <section className="sec wrap">
      <Head eyebrow="What we make" title="Open a box and look inside.">Six kinds of packaging from BROHPACKS. Open any box to see its finish and the machine that makes it.</Head>
      <div className="grid three">
        {PRODUCTS.map((p, i) => {
          const is = open === i
          const toggle = () => setOpen(is ? null : i)
          return (
            <Reveal
              key={p.slug}
              className={`card box-card ${is ? 'is-open' : ''}`}
              delay={(i % 3) * STAGGER}
              style={{ '--c': COLORS[i] }}
              onClick={(e) => {
                if (e.target.closest('a, button')) return
                toggle()
              }}
            >
              <small className="no">0{i + 1}</small>
              <div className="mini">
                <Box3D open={is ? 1 : 0} w={116} h={82} d={96} brand={BOX_LOOKS[i].brand} variant={BOX_LOOKS[i].variant} skin={BOX_LOOKS[i].skin}>
                  {BOX_LOOKS[i].items.map((it, j, all) => (
                    <span key={j} className={`box-item item-${it}`} style={{ '--j': j, '--x': j - (all.length - 1) / 2, opacity: is ? 1 : 0 }} />
                  ))}
                </Box3D>
              </div>
              <h3>{p.title}</h3>
              <p>{p.line}</p>
              <button type="button" className="opener" aria-expanded={is} onClick={toggle}>{is ? 'Close box' : 'Open box'}<span>{is ? '−' : '+'}</span></button>
              {is && (
                <div className="inside-list">
                  <ul className="dots">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
                  <p><b>Finish:</b> {p.finish}<br /><b>Made on:</b> {p.machine}</p>
                  <Link to={`/products/${p.slug}`}>View details →</Link>
                  <Link to={`/contact?product=${p.slug}`}>Ask for a quote →</Link>
                </div>
              )}
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

function Lightbox({ machine, onClose }) {
  const [shot, setShot] = useState(machine.img)
  const box = useRef(null)
  useEffect(() => {
    const back = document.activeElement
    box.current?.querySelector('.close')?.focus()
    const key = (e) => {
      if (e.key === 'Escape') return onClose()
      if (e.key !== 'Tab') return
      // keep keyboard focus inside the dialog
      const all = [...box.current.querySelectorAll('button')]
      const first = all[0], last = all[all.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    window.addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = ''; back?.focus?.() }
  }, [onClose])
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={machine.name} onClick={onClose}>
      <div ref={box} onClick={(e) => e.stopPropagation()}>
        <button type="button" className="close" aria-label="Close" onClick={onClose}>✕</button>
        <Img key={shot} className="big" name={shot} alt={machine.name} eager />
        <div>
          <small>{machine.stage}</small><h3>{machine.name}</h3><p><b>{machine.kind}</b></p><p>{machine.text}</p>
          <div className="thumbs">{[machine.img, ...machine.more].map((m, i) => <button type="button" key={m} aria-label={`Photo ${i + 1}`} className={m === shot ? 'on' : ''} onClick={() => setShot(m)}><Img name={m} alt="" /></button>)}</div>
        </div>
      </div>
    </div>
  )
}

export function Machinery() {
  const [stage, setStage] = useState('All')
  const [view, setView] = useState(null)
  const close = useCallback(() => setView(null), [])
  const stages = ['All', ...new Set(MACHINES.map((m) => m.stage))]
  return (
    <section className="sec wrap" id="machines">
      <Head eyebrow="Our machinery" title="Machines that build better packaging.">Ten machines, from the first cut to the finished carton. Tap a machine for more photos.</Head>
      <div className="chips">{stages.map((s) => <button type="button" key={s} className={s === stage ? 'on' : ''} onClick={() => setStage(s)}>{s}</button>)}</div>
      <div className="grid three">
        {MACHINES.map((m, i) => (stage === 'All' || m.stage === stage) && (
          <Reveal key={m.name} className="card machine-card" delay={(i % 3) * STAGGER} style={{ '--c': COLORS[i % 6] }}>
            <button type="button" onClick={() => setView(m)} aria-haspopup="dialog">
              <span className="ph"><Img name={m.img} alt={m.name} /></span>
              <small>{String(i + 1).padStart(2, '0')} · {m.stage}</small>
              <h3>{m.name}</h3>
              <p>{m.kind}</p>
            </button>
          </Reveal>
        ))}
      </div>
      {view && <Lightbox machine={view} onClose={close} />}
    </section>
  )
}

export function Why() {
  return (
    <section className="sec wrap">
      <Head eyebrow="Why choose us" title={<>Built for brands that care how their <em>pack</em> looks.</>}>We are a working factory with our own machines and our own quality lab.</Head>
      <div className="grid three">
        {WHY.map((w, i) => (
          <Reveal key={w.title} className="card why" delay={(i % 3) * STAGGER} style={{ '--c': COLORS[i] }}>
            <small className="no">No. 0{i + 1}</small><span className="ring">✦</span>
            <h3>{w.title}</h3><p>{w.text}</p><strong>{w.chip}</strong>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function Industries() {
  return (
    <section className="sec wrap">
      <Head center eyebrow="Industries we serve" title={<>Every industry that needs <em>packaging</em>.</>}>From pharma cartons to beauty boxes, for any company and product.</Head>
      <div className="orbs">
        {INDUSTRIES.map((x, i) => (
          <Reveal key={x.name} className="orb" delay={i * STAGGER} style={{ '--c': COLORS[i] }}>
            <div><Img name={x.img} alt={x.name} /></div><h3>{x.name}</h3><p>{x.text}</p>
          </Reveal>
        ))}
      </div>
      <p className="center-note">Also Automotive &amp; Lubricants. Don’t see your industry? <Link to="/contact">Tell us what you ship</Link>.</p>
    </section>
  )
}

/* Slow marquee of client logos. The list is drawn twice for a seamless loop;
   the copy is hidden from screen readers. Hover or focus pauses it. */
export function Clients() {
  const list = (copy) => (
    <ul aria-hidden={copy || undefined}>
      {CLIENTS.map((c, i) => (
        <li key={c.name} className="client" style={{ '--c': COLORS[i % 6] }}>
          <div>{c.img ? <Img name={c.img} alt={copy ? '' : c.name} /> : <b>{c.word}</b>}</div><p>{c.name}</p>
        </li>
      ))}
    </ul>
  )
  return (
    <section className="sec wrap">
      <Head eyebrow="Our clients" title="Brands that trust BROHPACKS." />
      <Reveal className="marquee" role="region" aria-label="Client logos, pauses on hover or focus" tabIndex={0}>
        <div className="marquee-track">{list(false)}{list(true)}</div>
      </Reveal>
    </section>
  )
}

export function SpecSheet() {
  const [i, setI] = useState(0)
  const p = PRODUCTS[i]
  return (
    <section className="sec wrap">
      <div className="panel">
        <Head eyebrow="Spec sheet · 6 product lines" title="Open the box: what we make, at a glance." />
        <div className="chips">{PRODUCTS.map((x, k) => <button type="button" key={x.slug} className={k === i ? 'on' : ''} onClick={() => setI(k)}>{x.short}</button>)}</div>
        <dl className="specs big">
          <div><dt>Size</dt><dd>{p.size}</dd></div><div><dt>Finish</dt><dd>{p.finish}</dd></div>
          <div><dt>Made on</dt><dd>{p.machine}</dd></div><div><dt>MOQ</dt><dd>On request</dd></div>
        </dl>
        <Link to={`/products/${p.slug}`}>View {p.title.toLowerCase()} →</Link>
      </div>
    </section>
  )
}

export function QualityBand({ link = true }) {
  return (
    <section className="dark">
      <div className="wrap split">
        <Reveal>
          <Eyebrow>Quality lab</Eyebrow>
          <h2>Every batch is tested before it ships.</h2>
          <p className="lead">Four testing machines in our quality lab check the board, print and finished carton.</p>
          <div className="stamps"><span className="s1">GSM<br /><b>CHECKED</b></span><span className="s2">RUB<br /><b>RESISTANT</b></span><span className="s3">LAB<br /><b>TESTED</b></span></div>
          {link && <Link to="/quality" className="btn tape-btn">Quality lab →</Link>}
        </Reveal>
        <div className="grid two">
          {TESTS.map((t, i) => (
            <Reveal key={t.name} className="test" delay={i * STAGGER} style={{ '--c': COLORS[i + 1] }}>
              <small>0{i + 1}</small><h3>{t.name}</h3><p>{t.text}</p><em>{t.what}</em><strong>{t.unit}</strong>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* One look per layer, bottom to top: kraft board, printed sheet, clear film,
   gold foil, and the die-cut outline with its crease lines. */
const LAYER_KINDS = ['board', 'print', 'film', 'foil', 'die']

/* Packaging gallery: AI-generated examples of the kinds of packs we print. */
export function PackGallery({ title = <>Packaging for <em>every</em> brand.</> }) {
  return (
    <section className="sec wrap">
      <Head center eyebrow="Packaging we make" title={title}>Medicine cartons, beauty boxes, food packs and more, printed and finished to your brand.</Head>
      <div className="grid three gallery">
        {GALLERY.map((g, i) => (
          <Reveal key={g.name} className="card gallery-card" delay={(i % 3) * STAGGER} style={{ '--c': COLORS[i] }}>
            <AiPhoto name={g.img} alt={g.name} className="ph" />
            <h3>{g.name}</h3><p>{g.text}</p>
          </Reveal>
        ))}
      </div>
      <p className="center-note">Illustrative images of the kinds of packs we make. <Link to="/contact">Send us your artwork</Link> for a sample.</p>
    </section>
  )
}

export function Layers() {
  const [open, setOpen] = useState(false)
  const [hot, setHot] = useState(-1)
  return (
    <section className="sec wrap">
      <div className="panel split">
        <button type="button" className={`stack ${open ? 'open' : ''}`} aria-expanded={open} aria-label={open ? 'Close the layers' : 'Open the layers'} onClick={() => { setOpen(!open); setHot(-1) }}>
          {LAYERS.map(([name], i) => (
            <span key={name} className={`layer layer-${LAYER_KINDS[i]} ${hot === i ? 'hot' : ''}`} style={{ '--i': i }} onMouseEnter={() => open && setHot(i)} onMouseLeave={() => setHot(-1)} />
          ))}
          {LAYERS.map(([name], i) => (
            <span key={name} className={`layer-label ${hot === i ? 'hot' : ''}`} style={{ '--i': i }} aria-hidden="true"><b>{i + 1}</b>{name}</span>
          ))}
          <span className="stack-hint" aria-hidden="true">{open ? 'Click to close' : 'Click the sheet to open it'}</span>
        </button>
        <Reveal>
          <Eyebrow>Inside the pack</Eyebrow>
          <h2>What your carton is made of.</h2>
          <p className="lead">A finished pack is built in layers, each added at its own stage on the line.</p>
          <button type="button" className="btn solid" aria-expanded={open} onClick={() => { setOpen(!open); setHot(-1) }}>{open ? 'Close the layers ✕' : 'Open the layers +'}</button>
          <ol className={`layer-list ${open ? 'open' : ''}`}>
            {LAYERS.map(([n, t], i) => (
              <li key={n} className={hot === i ? 'hot' : ''} onMouseEnter={() => open && setHot(i)} onMouseLeave={() => setHot(-1)}>
                <b>{i + 1}</b><span><strong>{n}</strong>{t}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}

/* inline checks, run on blur and again on submit. Return '' when the value is fine. */
const MAX_FILE = 4 * 1024 * 1024
const RULES = {
  name: (v) => (v.trim().length < 2 ? 'Please enter your name.' : ''),
  phone: (v) => (v.trim() && v.replace(/\D/g, '').length < 7 ? 'Please enter a valid phone number.' : ''),
  email: (v, d) => {
    if (v.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())) return 'Please enter a valid email address.'
    if (!v.trim() && !String(d.get('phone') || '').trim()) return 'Please add a phone number or email so we can reply.'
    return ''
  },
  artwork: (f) => (f && f.size > MAX_FILE ? 'Please attach a file smaller than 4 MB.' : ''),
}

export function QuoteForm() {
  const [params] = useSearchParams()
  const { list } = useQuote()
  const picked = params.get('product') || list[0] || ''
  const [product, setProduct] = useState(picked)
  const [errors, setErrors] = useState({})
  const [state, setState] = useState('idle') // idle | sending | sent | failed
  const [sentTo, setSentTo] = useState('')
  const formRef = useRef(null)
  const doneRef = useRef(null)
  useEffect(() => { setProduct(picked) }, [picked])
  useEffect(() => { if (state === 'sent') doneRef.current?.focus() }, [state])
  const listed = list.map((s) => PRODUCTS.find((p) => p.slug === s)?.title).filter(Boolean)

  const check = (name, data = new FormData(formRef.current)) => RULES[name]?.(data.get(name) ?? '', data) || ''
  const onBlur = (e) => { const n = e.target.name; if (RULES[n]) setErrors((er) => ({ ...er, [n]: check(n) })) }
  const onChange = (e) => {
    const n = e.target.name
    if (n === 'artwork' || errors[n]) setErrors((er) => ({ ...er, [n]: check(n) }))
    if (n === 'phone' && errors.email) setErrors((er) => ({ ...er, email: check('email') }))
  }
  const field = (name) => ({ name, 'aria-invalid': errors[name] ? true : undefined, 'aria-describedby': errors[name] ? `err-${name}` : undefined })
  const err = (name) => errors[name] && <span className="err" id={`err-${name}`}>{errors[name]}</span>

  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const next = Object.fromEntries(Object.keys(RULES).map((n) => [n, check(n, data)]))
    setErrors(next)
    const bad = Object.keys(RULES).find((n) => next[n])
    if (bad) return form.elements[bad]?.focus()
    setState('sending')
    try {
      const res = await fetch('/', { method: 'POST', body: data })
      if (!res.ok) throw new Error(res.status)
      setSentTo(String(data.get('name') || '').trim().split(/\s+/)[0])
      form.reset()
      setState('sent')
    } catch {
      setState('failed')
    }
  }

  if (state === 'sent') {
    return (
      <div className="form form-done" role="status" tabIndex={-1} ref={doneRef}>
        <span className="tick" aria-hidden="true">✓</span>
        <h3>Thank you{sentTo ? `, ${sentTo}` : ''}.</h3>
        <p>Your quote request has been sent. We will come back with a price and lead time.</p>
        <button type="button" className="btn" onClick={() => { setErrors({}); setState('idle') }}>Send another request</button>
      </div>
    )
  }

  const sending = state === 'sending'
  return (
    <form className="form" name="quote" ref={formRef} onSubmit={submit} onBlur={onBlur} onChange={onChange} noValidate>
      <span className="tape-strip" />
      <input type="hidden" name="form-name" value="quote" />
      <label className="hp">Leave this empty<input name="leave-empty" tabIndex="-1" autoComplete="off" /></label>
      <label>Your name<input {...field('name')} required autoComplete="name" />{err('name')}</label>
      <label><span>Company <em>optional</em></span><input name="company" autoComplete="organization" /></label>
      <label>Phone<input {...field('phone')} type="tel" placeholder="+91" autoComplete="tel" />{err('phone')}</label>
      <label>Email<input {...field('email')} type="email" autoComplete="email" />{err('email')}</label>
      <label>Product
        <select name="product" value={product} onChange={(e) => setProduct(e.target.value)}>
          <option value="">Choose a product…</option>
          {PRODUCTS.map((p) => <option key={p.slug} value={p.slug}>{p.title}</option>)}
          <option value="custom">Something else / custom</option>
        </select>
      </label>
      <label>Quantity<input name="quantity" placeholder="e.g. 5,000 cartons" /></label>
      <label className="full"><span>Size / specification <em>optional</em></span><input name="size" placeholder="e.g. 120 × 40 × 180 mm, matt lamination" /></label>
      <label className="full"><span>Message <em>optional</em></span><textarea name="message" rows="4" key={listed.join()} defaultValue={listed.length ? `Quote list: ${listed.join(', ')}` : ''} /></label>
      <label className="full"><span>Artwork / drawing <em>optional · max 4 MB</em></span><input {...field('artwork')} type="file" accept=".pdf,.png,.jpg,.jpeg,.ai,.cdr,.eps,.zip" />{err('artwork')}</label>
      <button className="btn tape-btn" disabled={sending} aria-busy={sending}>
        {sending ? <><span className="spinner" aria-hidden="true" />Sending…</> : 'Send quote request'}
      </button>
      <p className={`full status ${state === 'failed' ? 'bad' : ''}`} role="status">
        {state === 'failed' && 'Sorry, the request could not be sent. Please try again later.'}
      </p>
    </form>
  )
}

export function QuoteSection() {
  return (
    <section className="sec wrap split top" id="quote">
      <Reveal>
        <Eyebrow>Request a quote</Eyebrow>
        <h2>Tell us what goes in the box.</h2>
        <p className="lead">Share the product, size and quantity. Attach artwork if you have it. We will come back with a price and lead time.</p>
        {CONTACT.phone && <p><a className="btn ghost" href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>Call {CONTACT.phone}</a></p>}
        {CONTACT.email && <p><a className="btn ghost" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>}
      </Reveal>
      <QuoteForm />
    </section>
  )
}
