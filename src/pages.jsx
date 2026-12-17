import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PRODUCTS, COLORS, CONTACT, TESTS } from './data.js'
import { Reveal, STAGGER, Eyebrow, AddButton, Img, AiPhoto } from './components/common.jsx'
import { ProductArt } from './components/art.jsx'
import GluingMachineSection from './components/GluingMachineSection.jsx'
import { Hero, Sheets, Head, ProcessRoad, ProductionLine, BoxTypes, Machinery, Why, Industries, Clients, SpecSheet, QualityBand, Layers, QuoteForm, QuoteSection, PackGallery } from './components/sections.jsx'

function useTitle(t) {
  useEffect(() => { document.title = t ? `${t} | BROHPACKS` : 'BROHPACKS Private Limited | Printed Cartons & Packaging Manufacturer' }, [t])
}

export function Home() {
  useTitle()
  return <><Hero /><GluingMachineSection /><Sheets /><ProcessRoad /><ProductionLine /><BoxTypes /><Machinery /><Why /><Industries /><PackGallery /><Clients /><SpecSheet /><QualityBand /><Layers /><QuoteSection /></>
}

const PageHead = ({ eyebrow, title, children }) => (
  <div className="page-head"><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1><p className="lead">{children}</p></div>
)

const Card = ({ p, i }) => (
  <Reveal className="card product" delay={(i % 3) * STAGGER} style={{ '--c': COLORS[PRODUCTS.indexOf(p)] }}>
    <Link to={`/products/${p.slug}`} className="art" aria-label={p.title}>{p.photo ? <AiPhoto name={p.photo} alt="" /> : <ProductArt kind={p.art} />}</Link>
    <small>{p.tag}</small><h3><Link to={`/products/${p.slug}`}>{p.title}</Link></h3><p>{p.line}</p><AddButton slug={p.slug} />
  </Reveal>
)

export function Products() {
  useTitle('Products')
  const [q, setQ] = useState('')
  const found = PRODUCTS.filter((p) => `${p.title} ${p.line} ${p.tag} ${p.finish}`.toLowerCase().includes(q.trim().toLowerCase()))
  return (
    <div className="wrap page">
      <PageHead eyebrow="Product categories" title={<>Six product lines, <em>one</em> factory.</>}>Every product is made to order and can be printed, finished and sized to your requirement.</PageHead>
      <input className="search" type="search" aria-label="Search products" placeholder="Search products…" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="grid three">{found.map((p, i) => <Card key={p.slug} p={p} i={i} />)}</div>
      {!found.length && <p>No product matches “{q}”. <Link to="/contact">Ask us for a custom pack</Link>.</p>}
      <PackGallery title={<>Packs for <em>medicine</em>, beauty, food and more.</>} />
    </div>
  )
}

export function ProductDetail() {
  const { slug } = useParams()
  const p = PRODUCTS.find((x) => x.slug === slug)
  useTitle(p?.title)
  if (!p) return <NotFound />
  const i = PRODUCTS.indexOf(p)
  return (
    <div className="wrap page" key={slug}>
      <p className="crumbs"><Link to="/products">Products</Link> / {p.title}</p>
      <div className="split" style={{ '--c': COLORS[i] }}>
        <div className="sheet-art tall"><span className="tag">{p.tag}</span>{p.photo ? <AiPhoto name={p.photo} alt={`${p.title} example`} eager /> : <ProductArt kind={p.art} />}</div>
        <div>
          <Eyebrow>{p.tag}</Eyebrow><h1>{p.title}</h1><p className="lead">{p.line}</p>
          <ul className="dots">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
          <dl className="specs"><div><dt>Size</dt><dd>{p.size}</dd></div><div><dt>Finish</dt><dd>{p.finish}</dd></div><div><dt>Made on</dt><dd>{p.machine}</dd></div></dl>
          <div className="btns"><Link to={`/contact?product=${p.slug}`} className="btn tape-btn">Request a quote →</Link><AddButton slug={p.slug} /></div>
        </div>
      </div>
      <h2 className="related">Related products</h2>
      <div className="grid three">{[1, 2, 3].map((k, n) => <Card key={k} p={PRODUCTS[(i + k) % 6]} i={n} />)}</div>
    </div>
  )
}

export function Process() {
  useTitle('Process')
  return (
    <>
      <div className="wrap page tight"><PageHead eyebrow="Our process" title={<>Cut, print, laminate, die-cut and <em>fold</em>.</>}>See how an order moves through our plant, and the machines at each step.</PageHead></div>
      <ProcessRoad link={false} /><ProductionLine /><Machinery />
    </>
  )
}

export function Quality() {
  useTitle('Quality')
  return (
    <>
      <div className="wrap page tight"><PageHead eyebrow="Quality" title={<>Checked before it <em>leaves</em>.</>}>{TESTS.length} tests cover the board, the print and the finished carton.</PageHead></div>
      <QualityBand link={false} /><Layers />
    </>
  )
}

export function About() {
  useTitle('About')
  return (
    <>
      <div className="wrap page tight">
        <div className="split">
          <div>
            <PageHead eyebrow="About BROHPACKS" title={<>We make the <em>packaging</em> brands come in.</>}>BROHPACKS Private Limited manufactures packaging material of every kind, printed, finished and folded on our own machines.</PageHead>
            <dl className="specs big"><div><dt>Business</dt><dd>Packaging manufacturer</dd></div><div><dt>Machines</dt><dd>10 production machines</dd></div><div><dt>Quality lab</dt><dd>4 testing machines</dd></div><div><dt>Product lines</dt><dd>6</dd></div></dl>
          </div>
          <figure className="photo"><Img name="speedmaster" alt="Heidelberg Speedmaster press at BROHPACKS" eager /><figcaption>Heidelberg Speedmaster SM 74-5</figcaption></figure>
        </div>
      </div>
      <section className="sec wrap split">
        <figure className="photo"><Img name="board-stock" alt="Board and paper stock on pallets" /></figure>
        <Head eyebrow="Raw material" title="Board and paper stock, ready for the line.">Every pack starts here. Paper and board arrive in wrapped reams and are stacked on pallets in our store, then go to the Polar cutting machine.</Head>
      </section>
      <Why /><Industries /><PackGallery title={<>The packs we <em>print</em>.</>} /><Clients />
    </>
  )
}

export function Contact() {
  useTitle('Contact')
  return (
    <div className="wrap page">
      <PageHead eyebrow="Contact" title={<>Request a <em>quote</em> or say hello.</>}>Fill in the form and attach your artwork if you have it.</PageHead>
      <div className="split top">
        <QuoteForm />
        <div className="card info">
          <h3>BROHPACKS Private Limited</h3>
          {CONTACT.address && <p>{CONTACT.address}</p>}
          {CONTACT.phone && <p><a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>{CONTACT.phone}</a></p>}
          {CONTACT.email && <p><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>}
          <p>Tell us the product, size, quantity and finish you need: gloss or matt lamination, foil, or a custom die-cut shape.</p>
          <Link to="/products">Browse products →</Link>
        </div>
      </div>
    </div>
  )
}

export function NotFound() {
  useTitle('Page not found')
  return <div className="wrap page"><PageHead eyebrow="404" title="This box is empty.">The page you wanted is not here.</PageHead><Link to="/" className="btn tape-btn">Back home →</Link></div>
}
