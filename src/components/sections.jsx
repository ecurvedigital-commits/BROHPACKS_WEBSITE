import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { PRODUCTS, MACHINES, STEPS, LINE, TESTS, WHY, INDUSTRIES, CLIENTS, LAYERS, CONTACT, COLORS } from '../data.js'
import { useScroll, clamp, img, Reveal, Eyebrow, AddButton, useQuote } from './common.jsx'
import { Box3D, ProductArt, LineShape } from './art.jsx'

export function Hero() {
  const [ref, p] = useScroll()
  const fade = clamp(1 - p / 0.2)
  const move = clamp(p / 0.3)
  const open = clamp((p - 0.25) / 0.3)
  const rise = clamp((p - 0.52) / 0.38)
  return (
    <section ref={ref} className="hero">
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
              <Box3D open={open} ry={-32 + move * 14} rx={-22 - open * 6}>
                {PRODUCTS.map((s, i) => {
                  const k = clamp(rise * 2 - i * 0.18)
                  return (
                    <div key={s.slug} className="insert" style={{ '--c': COLORS[i], transform: `translate3d(${(i - 2.5) * k * 44}px, ${18 - k * (175 - i * 8)}px, ${80 - i * 30}px) rotateZ(${(i - 2.5) * k * 4}deg)`, opacity: open }}>
                      <small>0{i + 1}</small><b>{s.short}</b>
                    </div>
                  )
                })}
              </Box3D>
            </div>
            <div className="shadow" />
          </div>
        </div>
        <div className="scroll-hint" style={{ opacity: fade }}>SCROLL TO OPEN<i /></div>
      </div>
    </section>
  )
}

export function Sheets() {
  return (
    <section className="wrap sheets" aria-label="Product lines">
      {PRODUCTS.map((p, i) => (
        <article key={p.slug} className="sheet" style={{ '--c': COLORS[i], top: 84 + i * 8 }}>
          <div className="sheet-art"><span className="tag">{p.tag}</span><ProductArt kind={p.art} /></div>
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

export function ProcessRoad({ link = true }) {
  const [ref, p] = useScroll()
  return (
    <section className="sec wrap">
      <Head eyebrow="Manufacturing process" title="From blank sheet to finished carton.">Every pack starts in our store and moves through five stages under one roof.</Head>
      {link && <Link to="/process" className="btn ghost">Full process →</Link>}
      <div className="road" ref={ref}>
        <div className="road-line"><span style={{ height: `${clamp(p * 1.4 + 0.08) * 100}%` }} /></div>
        {STEPS.map((s, i) => (
          <Reveal key={s.title} className={`stop ${i % 2 ? 'right' : ''}`} style={{ '--c': COLORS[i] }}>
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
                <figure className="machine"><figcaption><i /> 0{i + 1} · {s.tag}</figcaption><img src={img(s.img)} alt={s.title} loading="lazy" /></figure>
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

export function BoxTypes() {
  const [open, setOpen] = useState(null)
  return (
    <section className="sec wrap">
      <Head eyebrow="What we make" title="Open a box and look inside.">Six kinds of packaging from BROHPACKS. Open any box to see its finish and the machine that makes it.</Head>
      <div className="grid three">
        {PRODUCTS.map((p, i) => {
          const is = open === i
          return (
            <Reveal key={p.slug} className="card box-card" delay={(i % 3) * 90} style={{ '--c': COLORS[i] }}>
              <small className="no">0{i + 1}</small>
              <div className="mini"><Box3D open={is ? 1 : 0} w={116} h={82} d={96} brand={i % 2 === 0} variant={['', 'white', '', 'dark', 'white', ''][i]} /></div>
              <h3>{p.title}</h3>
              <p>{p.line}</p>
              <button type="button" className="opener" aria-expanded={is} onClick={() => setOpen(is ? null : i)}>{is ? 'Close box' : 'Open box'}<span>{is ? '−' : '+'}</span></button>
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
  useEffect(() => {
    const key = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = '' }
  }, [onClose])
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={machine.name} onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()}>
        <button type="button" className="close" aria-label="Close" onClick={onClose}>✕</button>
        <img className="big" src={img(shot)} alt={machine.name} />
        <div>
          <small>{machine.stage}</small><h3>{machine.name}</h3><p><b>{machine.kind}</b></p><p>{machine.text}</p>
          <div className="thumbs">{[machine.img, ...machine.more].map((m, i) => <button type="button" key={m} aria-label={`Photo ${i + 1}`} className={m === shot ? 'on' : ''} onClick={() => setShot(m)}><img src={img(m)} alt="" /></button>)}</div>
        </div>
      </div>
    </div>
  )
}

export function Machinery() {
  const [stage, setStage] = useState('All')
  const [view, setView] = useState(null)
  const stages = ['All', ...new Set(MACHINES.map((m) => m.stage))]
  return (
    <section className="sec wrap" id="machines">
      <Head eyebrow="Our machinery" title="Machines that build better packaging.">Ten machines, from the first cut to the finished carton. Tap a machine for more photos.</Head>
      <div className="chips">{stages.map((s) => <button type="button" key={s} className={s === stage ? 'on' : ''} onClick={() => setStage(s)}>{s}</button>)}</div>
      <div className="grid three">
        {MACHINES.map((m, i) => (stage === 'All' || m.stage === stage) && (
          <Reveal key={m.name} className="card machine-card" delay={(i % 3) * 90} style={{ '--c': COLORS[i % 6] }}>
            <button type="button" onClick={() => setView(m)}>
              <img src={img(m.img)} alt={m.name} loading="lazy" />
              <small>{String(i + 1).padStart(2, '0')} · {m.stage}</small>
              <h3>{m.name}</h3>
              <p>{m.kind}</p>
            </button>
          </Reveal>
        ))}
      </div>
      {view && <Lightbox machine={view} onClose={() => setView(null)} />}
    </section>
  )
}

export function Why() {
  return (
    <section className="sec wrap">
      <Head eyebrow="Why choose us" title={<>Built for brands that care how their <em>pack</em> looks.</>}>We are a working factory with our own machines and our own quality lab.</Head>
      <div className="grid three">
        {WHY.map((w, i) => (
          <Reveal key={w.title} className="card why" delay={(i % 3) * 90} style={{ '--c': COLORS[i] }}>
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
          <Reveal key={x.name} className="orb" delay={i * 80} style={{ '--c': COLORS[i] }}>
            <div><img src={img(x.img)} alt={x.name} loading="lazy" /></div><h3>{x.name}</h3><p>{x.text}</p>
          </Reveal>
        ))}
      </div>
      <p className="center-note">Also Automotive &amp; Lubricants. Don’t see your industry? <Link to="/contact">Tell us what you ship</Link>.</p>
    </section>
  )
}

export function Clients() {
  return (
    <section className="sec wrap">
      <Head eyebrow="Our clients" title="Brands that trust BROHPACKS." />
      <div className="grid four">
        {CLIENTS.map((c, i) => (
          <Reveal key={c.name} className="client" delay={(i % 4) * 70} style={{ '--c': COLORS[i % 6] }}>
            <div>{c.img ? <img src={img(c.img)} alt={c.name} loading="lazy" /> : <b>{c.word}</b>}</div><p>{c.name}</p>
          </Reveal>
        ))}
      </div>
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
            <Reveal key={t.name} className="test" delay={i * 90} style={{ '--c': COLORS[i + 1] }}>
              <small>0{i + 1}</small><h3>{t.name}</h3><p>{t.text}</p><em>{t.what}</em><strong>{t.unit}</strong>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

const LAYER_COLORS = ['#c99c68', '#2f7fe0', '#9fbbd6', '#d4a93f', '#8a5a33']

export function Layers() {
  const [open, setOpen] = useState(false)
  return (
    <section className="sec wrap">
      <div className="panel split">
        <div className={`stack ${open ? 'open' : ''}`} aria-hidden="true">
          {LAYERS.map(([name], i) => <div key={name} style={{ '--i': i, '--c': LAYER_COLORS[i] }}><span>{i + 1}</span></div>)}
        </div>
        <Reveal>
          <Eyebrow>Inside the pack</Eyebrow>
          <h2>What your carton is made of.</h2>
          <p className="lead">A finished pack is built in layers, each added at its own stage on the line.</p>
          <button type="button" className="btn solid" onClick={() => setOpen(!open)}>{open ? 'Close the layers ✕' : 'Open the layers +'}</button>
          <ol className="layer-list">{LAYERS.map(([n, t], i) => <li key={n} style={{ opacity: open ? 1 : 0.6 }}><b>{i + 1}</b><span><strong>{n}</strong>{t}</span></li>)}</ol>
        </Reveal>
      </div>
    </section>
  )
}

export function QuoteForm() {
  const [params] = useSearchParams()
  const { list } = useQuote()
  const picked = params.get('product') || list[0] || ''
  const [product, setProduct] = useState(picked)
  const [status, setStatus] = useState('')
  useEffect(() => { setProduct(picked) }, [picked])
  const listed = list.map((s) => PRODUCTS.find((p) => p.slug === s)?.title).filter(Boolean)

  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (data.get('artwork')?.size > 4 * 1024 * 1024) return setStatus('Please attach a file smaller than 4 MB.')
    if (!data.get('phone') && !data.get('email')) return setStatus('Please add a phone number or email so we can reply.')
    setStatus('Sending…')
    try {
      const res = await fetch('/', { method: 'POST', body: data })
      if (!res.ok) throw new Error(res.status)
      form.reset()
      setStatus('Thank you. Your quote request has been sent.')
    } catch {
      setStatus('Sorry, the request could not be sent. Please try again later.')
    }
  }

  return (
    <form className="form" name="quote" onSubmit={submit}>
      <span className="tape-strip" />
      <input type="hidden" name="form-name" value="quote" />
      <label className="hp">Leave this empty<input name="leave-empty" tabIndex="-1" autoComplete="off" /></label>
      <label>Your name<input name="name" required /></label>
      <label><span>Company <em>optional</em></span><input name="company" /></label>
      <label>Phone<input name="phone" type="tel" placeholder="+91" /></label>
      <label>Email<input name="email" type="email" /></label>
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
      <label className="full"><span>Artwork / drawing <em>optional · max 4 MB</em></span><input name="artwork" type="file" accept=".pdf,.png,.jpg,.jpeg,.ai,.cdr,.eps,.zip" /></label>
      <button className="btn tape-btn">Send quote request</button>
      <p className="full status" role="status">{status}</p>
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
