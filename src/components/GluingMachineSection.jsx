import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Reveal, STAGGER, useInView, useReducedMotion } from './Reveal.jsx'
import { Eyebrow, Img } from './common.jsx'
import { MACHINES } from '../data.js'
import './GluingMachineSection.css'

/* ===================================================================
   EDIT HERE: all copy and numbers for this section.
   Nothing below this block needs to change for wording updates.
   =================================================================== */

const COPY = {
  eyebrow: 'Folding & gluing automation',
  titleStart: 'How our folder-gluer turns a flat blank into a ',
  titleEm: 'finished',
  titleEnd: ' carton.',
  lead: 'Follow a printed medicine carton through the six stations of our Bagempam Hi-Speed folder gluer, from the feeder to the output bin.',
  counterLabel: 'Cartons packed',
  counterNote: 'Demo animation, not live production data.',
  ok: 'Glue OK',
  reject: 'Reject',
  pause: 'Pause',
  play: 'Play',
  rejectLabel: 'Rejected',
  photoLabel: 'One machine, all six stations',
  photoNote: 'Every station above is a section of this one machine. A blank goes in at the feeder and comes out a finished carton, in a single pass.',
  tablistLabel: 'Folder-gluer stations',
  stationOf: (n, total) => `Station ${String(n).padStart(2, '0')} of ${String(total).padStart(2, '0')}`,
  svgTitle: 'Top view of a folder-gluer',
  svgDesc: 'Printed carton blanks move left to right on a belt through feeding, pre-breaking, gluing, folding, pressing, and a camera check, then drop into the output bin. Rejected cartons are pushed off into a reject tray.',
}

/* The six stations, in machine order. `short` is the label drawn on the machine.
   `photo` is the real machine photo shown beside the text (file name in /public/img). */
const STEPS = [
  { short: 'Feeding', name: 'Feeding', part: 'Vacuum feeder', photo: 'folder-close',
    text: 'Flat, printed blanks wait in a stack in the feeder. Suction and a feed belt pull the bottom blank out one at a time, with an even gap, so each one enters the line square.' },
  { short: 'Pre-break', name: 'Pre-breaking (crease)', part: 'Pre-break section', photo: 'folder-gluer',
    text: 'The main crease lines are folded right over and opened again. This loosens the board so the carton folds cleanly at the next stations and opens easily on the filling line.' },
  { short: 'Gluing', name: 'Gluing', part: 'Glue nozzle', photo: 'folder-gluer',
    text: 'A nozzle lays a thin line of glue on the flap. It fires only while a blank is underneath, so glue goes on the carton and not on the belt.' },
  { short: 'Folding', name: 'Folding', part: 'Folding belts and guides', photo: 'folder-gluer',
    text: 'Belts and guides turn the panels over along the creases. The lower flap folds first, then the top flap folds down and lands on the glue line.' },
  { short: 'Pressing', name: 'Pressing', part: 'Pressing belts', photo: 'folder-gluer',
    text: 'The folded carton runs between pressing belts that hold it under even pressure while the glue sets, so the joint comes out flat and firm.' },
  { short: 'Check', name: 'Check and count', part: 'Camera and counter', photo: 'folder-gluer',
    text: 'A camera checks each carton as it passes. Good cartons are counted into the output bin. A carton that fails the check is pushed off the belt into the reject tray.' },
]

/* the real machine, taken from the machinery list in data.js */
const MACHINE = MACHINES.find((m) => m.stage === 'Folding & Gluing')

/* EDIT: confirm each benefit and spec with the production team before publishing.
   Specs set to TBC show "On request" on the site until you fill in the real value. */
const TBC = null
const PHARMA = {
  eyebrow: 'Pharma packaging',
  title: 'Gluing built for medicine packaging',
  lead: 'Medicine cartons and wrappers need neat joints, square shapes and the same result on every pack.',
  benefits: [
    { title: 'Clean, even glue lines', text: 'Glue is laid only where the blank needs it, so joints stay neat and printed panels stay clean.' },
    { title: 'Cartons that open easily', text: 'Pre-broken creases help cartons open and fill smoothly on your packing line.' },
    { title: 'Checked before counting', text: 'Cartons are checked at the end of the line before they are counted and packed.' },
    { title: 'Ready to fill', text: 'Cartons arrive folded, glued and counted, ready for your product.' },
  ],
  specs: [
    ['Machine', MACHINE?.name],
    ['Type', MACHINE?.kind],
    ['Carton style', TBC],     // e.g. 'Straight-line, tuck-end'
    ['Running speed', TBC],    // e.g. 'Up to ____ cartons / min'
    ['Blank size range', TBC], // e.g. '___ × ___ mm to ___ × ___ mm'
    ['Board', TBC],            // e.g. '___ to ___ GSM'
  ],
  tbcText: 'On request',
  cta: 'Get a quote',
  ctaTarget: 'quote', // id of the quote form section on the home page
}

const TIMING = {
  tabMs: 3000,      // auto-advance per tab
  speed: 120,       // belt speed in SVG units per second
  rejectEvery: 7,   // about 1 in 7 cartons is rejected (raise it for fewer rejects)
  rejectOffset: 4,  // which carton in each group (makes the first reject show early)
  flashMs: 1100,    // how long "Glue OK" / "Reject" stays up
  stillT: 1,        // first frame shown (seconds into the cycle)
}

/* ===================================================================
   Machine geometry (SVG units). Change only if you redraw the machine.
   =================================================================== */

const W = 1200, H = 384
const BELT = { x: 40, y: 130, w: 1080, h: 150 }
const SW = 180 // station width
const CW = 100, CH = 120, CY = 145 // carton blank: width, height, top y on the belt
const CREASE_T = 40, CREASE_B = 90 // crease lines in carton coordinates
const START_X = 60, END_X = 1100, COUNT = 4
const LEN = END_X - START_X, GAP = LEN / COUNT
const NOZZLE_X = 490, CAMERA_X = 1000, MARK = 40
const stationX = (i) => BELT.x + SW * i

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2)
const flip = (y, s) => `translate(0 ${y}) scale(1 ${s}) translate(0 ${-y})`

export default function GluingMachineSection() {
  const navigate = useNavigate()
  const reduced = useReducedMotion() // only used for scroll behaviour; the machine always plays
  const [sectionRef, inView] = useInView({ threshold: 0.15 })
  const [playing, setPlaying] = useState(true)
  const [active, setActive] = useState(0)
  const [packed, setPacked] = useState(0)
  const [rejected, setRejected] = useState(0)
  const [scan, setScan] = useState(null) // { ok, n }
  const running = playing && inView

  /* refs to the SVG nodes the loop moves */
  const cartons = useRef([])
  const parts = useRef([])
  const fx = useRef({})
  const sim = useRef({ t: TIMING.stillT, lastC: [], scanned: [], rejectPrev: [] })
  const tabs = useRef([])
  const bars = useRef([])
  const tab = useRef({ active: 0, elapsed: 0 })

  const fxRef = (key) => (el) => { fx.current[key] = el }

  useLayoutEffect(() => {
    parts.current = cartons.current.map((g) => ({
      g,
      flapB: g.querySelector('.gm-flap-b'), flapT: g.querySelector('.gm-flap-t'),
      bFront: g.querySelector('.b-front'), bBack: g.querySelector('.b-back'),
      tFront: g.querySelector('.t-front'), tBack: g.querySelector('.t-back'),
      glue: g.querySelector('.gm-glue-g'), creases: g.querySelector('.gm-creases'),
    }))
  }, [])

  const onScan = useCallback((ok) => {
    setScan((s) => ({ ok, n: (s?.n || 0) + 1 }))
    if (!ok) setRejected((n) => n + 1)
  }, [])
  const onPacked = useCallback(() => {
    setPacked((n) => n + 1)
    fx.current.bin?.animate?.([{ transform: 'scale(1)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }],
      { duration: 400, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)' })
  }, [])

  /* draws one frame for time t (seconds). emit=false paints without counting. */
  const paint = useCallback((t, emit) => {
    const s = sim.current, f = fx.current
    const travel = t * TIMING.speed
    let nozzle = 0, vacuum = 0, rollers = 0, beam = 0, kick = 0

    parts.current.forEach((p, k) => {
      const raw = travel + k * GAP
      const c = Math.floor(raw / LEN)
      const x = START_X + (raw - c * LEN)
      const cx = x + CW / 2
      const serial = c * COUNT + (COUNT - 1 - k)
      const reject = serial % TIMING.rejectEvery === TIMING.rejectOffset

      if (s.lastC[k] !== c) {
        if (emit && s.lastC[k] !== undefined && !s.rejectPrev[k]) onPacked()
        s.lastC[k] = c
        s.scanned[k] = cx >= CAMERA_X // already past the camera on first paint
      }
      s.rejectPrev[k] = reject

      // feeding: vacuum works while the blank slides out of the stack
      if (cx > 110 && cx < 180) vacuum = 1
      // pre-break: flaps fold most of the way over and spring back
      const pre = Math.sin(Math.PI * clamp((cx - 250) / 120)) * 0.8
      if (pre > 0.1) rollers = 1
      // gluing: the line grows from the leading edge as the blank passes the nozzle
      const glue = clamp((x + CW - 8 - NOZZLE_X) / (CW - 16))
      if (NOZZLE_X >= x + 8 && NOZZLE_X <= x + CW - 8) nozzle = 1
      // folding: lower flap first, then the top flap lands on the glue
      const fb = ease(clamp((cx - 600) / 70))
      const ft = ease(clamp((cx - 685) / 70))
      const sB = (1 - pre) * (1 - 2 * fb)
      const sT = (1 - pre) * (1 - 2 * ft)
      // pressing: a light squeeze under the belts
      const comp = Math.sin(Math.PI * clamp((cx - 780) / 140))
      // check: camera reads the carton once as its centre passes
      if (Math.abs(cx - CAMERA_X) < 45) beam = 1
      if (!s.scanned[k] && cx >= CAMERA_X) {
        s.scanned[k] = true
        if (emit) onScan(!reject)
      }
      // reject: pushed off the belt into the tray; good cartons drop into the bin
      let dy = 0, op = 1, sc = 1, xd = x
      if (reject) {
        const push = ease(clamp((cx - 1015) / 60))
        dy = push * 116
        if (cx > 1015) xd = 965 + 35 * push // stops over the tray instead of riding on
        op = 1 - clamp((cx - 1125) / 25)
        if (cx > 1000 && cx < 1090) kick = Math.max(kick, Math.sin(Math.PI * clamp((cx - 1000) / 90)))
      } else {
        const drop = clamp((cx - 1110) / 40)
        sc = 1 - 0.25 * drop
        op = 1 - drop
      }

      p.g.setAttribute('transform', `translate(${xd} ${CY + dy}) translate(50 65) scale(${sc} ${sc * (1 - 0.06 * comp)}) translate(-50 -65)`)
      p.g.style.opacity = op
      p.flapB.setAttribute('transform', flip(CREASE_B, sB))
      p.flapT.setAttribute('transform', flip(CREASE_T, sT))
      p.bFront.style.opacity = sB >= 0 ? 1 : 0
      p.bBack.style.opacity = sB >= 0 ? 0 : 1
      p.tFront.style.opacity = sT >= 0 ? 1 : 0
      p.tBack.style.opacity = sT >= 0 ? 0 : 1
      p.glue.setAttribute('transform', `translate(${CW - 8} 0) scale(${glue} 1) translate(${-(CW - 8)} 0)`)
      p.creases.style.opacity = clamp(pre / 0.4)
    })

    const shift = `translate(${travel % MARK} 0)`
    f.belt?.setAttribute('transform', shift)
    f.press?.setAttribute('transform', shift)
    if (f.nozzle) f.nozzle.style.opacity = nozzle
    if (f.vacuum) f.vacuum.style.opacity = vacuum ? 1 : 0.25
    if (f.rollers) f.rollers.style.opacity = rollers ? 1 : 0
    if (f.beam) f.beam.style.opacity = beam ? 0.9 : 0
    f.kicker?.setAttribute('transform', `translate(0 ${kick * 100})`)
  }, [onPacked, onScan])

  /* first frame, before the loop starts */
  useLayoutEffect(() => { paint(sim.current.t, false) }, [paint])

  /* tab progress lives in the same loop, so it runs and pauses with the machine */
  useEffect(() => {
    tab.current = { active, elapsed: 0 }
    bars.current.forEach((b) => { if (b) b.style.transform = '' })
  }, [active])

  /* the loop: runs only while playing, in view, and motion is allowed */
  useEffect(() => {
    if (!running) return
    let raf = 0
    let last = performance.now()
    const frame = (now) => {
      const dt = Math.min(0.1, (now - last) / 1000)
      sim.current.t += dt
      last = now
      paint(sim.current.t, true)
      const tb = tab.current
      tb.elapsed += dt * 1000
      const bar = bars.current[tb.active]
      if (bar) bar.style.transform = `scaleX(${clamp(tb.elapsed / TIMING.tabMs)})`
      if (tb.elapsed >= TIMING.tabMs) { tb.elapsed = 0; setActive((a) => (a + 1) % STEPS.length) }
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [running, paint])

  /* hide the camera flash after a moment */
  useEffect(() => {
    if (!scan || !running) return
    const id = setTimeout(() => setScan((s) => (s && s.n === scan.n ? null : s)), TIMING.flashMs)
    return () => clearTimeout(id)
  }, [scan, running])

  /* tabs: arrow keys move between stations (WAI-ARIA tabs pattern) */
  const pick = (i) => { setActive(i); tabs.current[i]?.focus() }
  const onKey = (e) => {
    const n = STEPS.length
    const to = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: n - 1 }[e.key]
    if (to === undefined) return
    e.preventDefault()
    pick((to + n) % n)
  }

  const goQuote = (e) => {
    e.preventDefault()
    const el = document.getElementById(PHARMA.ctaTarget)
    if (!el) return navigate('/contact')
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
    el.querySelector('input:not([type=hidden]):not([tabindex="-1"])')?.focus({ preventScroll: true })
  }

  const step = STEPS[active]

  return (
    <section ref={sectionRef} className={`gm sec ${running ? '' : 'is-paused'}`} id="gluing" aria-labelledby="gm-title">
      <div className="wrap">
        <Reveal className="head">
          <Eyebrow>{COPY.eyebrow}</Eyebrow>
          <h2 id="gm-title">{COPY.titleStart}<em>{COPY.titleEm}</em>{COPY.titleEnd}</h2>
          <p className="lead">{COPY.lead}</p>
        </Reveal>

        <Reveal className="gm-stage" delay={STAGGER}>
          <div className="gm-bar">
            <p className="gm-counter">
              <span>{COPY.counterLabel}</span>
              <strong>{packed.toLocaleString('en-IN')}</strong>
            </p>
            <p className="gm-counter bad">
              <span>{COPY.rejectLabel}</span>
              <strong>{rejected.toLocaleString('en-IN')}</strong>
            </p>
            <p className="gm-note">{COPY.counterNote}</p>
            <button type="button" className={`gm-toggle ${playing ? '' : 'is-play'}`} aria-pressed={!playing} onClick={() => setPlaying(!playing)}>
              <span aria-hidden="true" className={`gm-icon ${playing ? 'pause' : 'play'}`} />
              {playing ? COPY.pause : COPY.play}
              <span className="sr-only"> animation</span>
            </button>
          </div>

          <figure className="gm-figure">
            <svg className="gm-svg" viewBox={`0 0 ${W} ${H}`} width={W} height={H} role="img" aria-labelledby="gm-svg-title gm-svg-desc">
              <title id="gm-svg-title">{COPY.svgTitle}</title>
              <desc id="gm-svg-desc">{COPY.svgDesc}</desc>
              <defs>
                <clipPath id="gm-belt-clip"><rect x={BELT.x} y={BELT.y} width={BELT.w} height={BELT.h} rx="10" /></clipPath>
                <clipPath id="gm-press-clip"><rect x="770" y="172" width="160" height="76" rx="6" /></clipPath>
              </defs>

              {/* stations: highlight, divider, label */}
              {STEPS.map((s, i) => (
                <g key={s.short} className={`gm-zone ${i === active ? 'on' : ''}`}>
                  <rect className="gm-zone-hl" x={stationX(i) + 4} y="58" width={SW - 8} height="240" rx="14" />
                  {i > 0 && <line className="gm-div" x1={stationX(i)} x2={stationX(i)} y1="62" y2="296" />}
                  <text className="gm-num" x={stationX(i) + SW / 2} y="20" textAnchor="middle">{String(i + 1).padStart(2, '0')}</text>
                  <text className="gm-name" x={stationX(i) + SW / 2} y="40" textAnchor="middle">{s.short}</text>
                </g>
              ))}

              {/* frame and belt */}
              <rect className="gm-rail" x="30" y="118" width="1100" height="10" rx="4" />
              <rect className="gm-rail" x="30" y="282" width="1100" height="10" rx="4" />
              <rect className="gm-belt" x={BELT.x} y={BELT.y} width={BELT.w} height={BELT.h} rx="10" />
              <g clipPath="url(#gm-belt-clip)">
                <g ref={fxRef('belt')}>
                  {Array.from({ length: Math.ceil(BELT.w / MARK) + 3 }, (_, i) => (
                    <rect key={i} className="gm-mark" x={BELT.x - MARK + i * MARK} y={BELT.y} width="3" height={BELT.h} />
                  ))}
                </g>
              </g>

              {/* output bin and reject tray */}
              <g ref={fxRef('bin')} className="gm-bin-g">
                <rect className="gm-bin" x="1126" y="142" width="68" height="126" rx="8" />
                {[0, 1, 2].map((i) => <rect key={i} className="gm-pile" x={1134 + i * 2} y={196 - i * 6} width="52" height="34" rx="3" />)}
              </g>
              <text className="gm-small" x="1160" y="288" textAnchor="middle">BIN</text>
              <rect className="gm-tray" x="984" y="298" width="138" height="82" rx="10" />
              {Array.from({ length: Math.min(rejected, 3) }, (_, i) => (
                <rect key={i} className="gm-reject-pile" x={1004 + i * 3} y={318 - i * 4} width="98" height="46" rx="3" />
              ))}
              <text className="gm-small gm-bad-text" x="1053" y="314" textAnchor="middle">REJECT</text>

              {/* pre-break rollers (light up while creases break) */}
              <g className="gm-roller-base">
                <rect x="302" y="176" width="16" height="18" rx="5" /><rect x="302" y="226" width="16" height="18" rx="5" />
              </g>
              <g ref={fxRef('rollers')} className="gm-roller-on" style={{ opacity: 0 }}>
                <rect x="302" y="176" width="16" height="18" rx="5" /><rect x="302" y="226" width="16" height="18" rx="5" />
              </g>

              {/* folding guides */}
              <path className="gm-guide" d="M596 150 C640 150 660 196 700 200 M596 270 C640 270 650 240 690 236 M680 150 C720 150 740 190 760 190" />

              {/* cartons */}
              {Array.from({ length: COUNT }, (_, k) => (
                <g key={k} className="gm-carton" ref={(el) => { cartons.current[k] = el }}>
                  <g className="gm-body">
                    <rect className="gm-face" x="0" y="40" width="100" height="50" />
                    <rect className="gm-band" x="0" y="40" width="20" height="50" />
                    <path className="gm-cross" d="M5 65h10M10 60v10" />
                    <rect className="gm-ink" x="28" y="49" width="44" height="7" rx="2" />
                    <rect className="gm-ink soft" x="28" y="62" width="60" height="3" />
                    <rect className="gm-ink soft" x="28" y="69" width="50" height="3" />
                    <rect className="gm-ink soft" x="28" y="76" width="36" height="3" />
                  </g>
                  <g className="gm-flap-b">
                    <g className="b-front"><rect className="gm-face" x="0" y="90" width="100" height="30" /><rect className="gm-band" x="0" y="90" width="20" height="30" /><rect className="gm-ink soft" x="28" y="98" width="40" height="3" /></g>
                    <g className="b-back" style={{ opacity: 0 }}><rect className="gm-face" x="0" y="90" width="100" height="30" /><rect className="gm-band" x="0" y="90" width="20" height="30" /></g>
                    <g className="gm-glue-g"><rect className="gm-glue" x="8" y="110" width="84" height="5" rx="2.5" /></g>
                  </g>
                  <g className="gm-flap-t">
                    <g className="t-front"><rect className="gm-face" x="2" y="0" width="96" height="40" /><rect className="gm-band" x="2" y="0" width="18" height="40" /><rect className="gm-ink soft" x="28" y="14" width="50" height="3" /><rect className="gm-ink soft" x="28" y="21" width="34" height="3" /></g>
                    <g className="t-back" style={{ opacity: 0 }}><rect className="gm-face" x="2" y="0" width="96" height="40" /><rect className="gm-band" x="2" y="0" width="18" height="40" /><rect className="gm-ink" x="28" y="10" width="44" height="7" rx="2" /><rect className="gm-ink soft" x="28" y="23" width="56" height="3" /></g>
                  </g>
                  <g className="gm-creases" style={{ opacity: 0 }}>
                    <line x1="0" x2="100" y1={CREASE_T} y2={CREASE_T} /><line x1="0" x2="100" y1={CREASE_B} y2={CREASE_B} />
                  </g>
                </g>
              ))}

              {/* feeder stack sits over the belt; blanks slide out from under it */}
              <g className="gm-stack">
                {[2, 1, 0].map((i) => <rect key={i} x={55 + i * 3} y={141 - i * 3} width="110" height="128" rx="3" />)}
                <rect className="gm-band" x="55" y="141" width="22" height="128" />
              </g>
              <g ref={fxRef('vacuum')} className="gm-vacuum" style={{ opacity: 0.25 }}>
                {[80, 110, 140].map((x) => <circle key={x} cx={x} cy="306" r="7" />)}
              </g>
              <text className="gm-small" x="110" y="336" textAnchor="middle">VACUUM</text>

              {/* glue unit */}
              <rect className="gm-unit" x="455" y="66" width="70" height="40" rx="8" />
              <text className="gm-unit-text" x="490" y="91" textAnchor="middle">GLUE</text>
              <line className="gm-arm" x1={NOZZLE_X} x2={NOZZLE_X} y1="106" y2="250" />
              <circle ref={fxRef('nozzle')} className="gm-nozzle-glow" cx={NOZZLE_X} cy="257" r="16" style={{ opacity: 0 }} />
              <circle className="gm-nozzle" cx={NOZZLE_X} cy="257" r="6" />

              {/* pressing belts (marks move with the cartons) */}
              <rect className="gm-press" x="770" y="172" width="160" height="76" rx="6" />
              <g clipPath="url(#gm-press-clip)">
                <g ref={fxRef('press')}>
                  {Array.from({ length: 7 }, (_, i) => <rect key={i} className="gm-press-mark" x={770 - MARK + i * MARK} y="172" width="3" height="76" />)}
                </g>
              </g>
              {[772, 928].map((x) => <circle key={x} className="gm-press-roll" cx={x} cy="210" r="9" />)}

              {/* camera, beam, reject pusher */}
              <polygon ref={fxRef('beam')} className="gm-beam" points="992,110 1008,110 1044,282 956,282" style={{ opacity: 0 }} />
              <rect className="gm-unit" x="978" y="80" width="44" height="30" rx="7" />
              <circle className="gm-lens" cx={CAMERA_X} cy="98" r="7" />
              <g ref={fxRef('kicker')}>
                <rect className="gm-kicker" x="1062" y="66" width="8" height="48" rx="3" />
                <rect className="gm-kicker" x="1036" y="110" width="60" height="10" rx="4" />
              </g>
              {scan && (
                <g key={scan.n} className={`gm-badge ${scan.ok ? 'ok' : 'bad'}`}>
                  <rect className="gm-badge-bg" x={CAMERA_X - 46} y="48" width="92" height="28" rx="14" />
                  <text x={CAMERA_X} y="67" textAnchor="middle">{scan.ok ? COPY.ok : COPY.reject}</text>
                </g>
              )}
              <rect className="gm-zone-ring" x={stationX(0) + 4} y="58" width={SW - 8} height="240" rx="14" style={{ transform: `translateX(${active * SW}px)` }} />
            </svg>
          </figure>
        </Reveal>

        <Reveal className="gm-steps" delay={STAGGER * 2}>
          <div className="gm-tabs" role="tablist" aria-label={COPY.tablistLabel} onKeyDown={onKey}>
            {STEPS.map((s, i) => (
              <button
                key={s.name}
                ref={(el) => { tabs.current[i] = el }}
                type="button"
                role="tab"
                id={`gm-tab-${i}`}
                aria-selected={i === active}
                aria-controls="gm-panel"
                tabIndex={i === active ? 0 : -1}
                className={`gm-tab ${i === active ? 'on' : ''} ${i < active ? 'done' : ''}`}
                onClick={() => setActive(i)}
              >
                <span className="gm-tab-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="gm-tab-name">{s.short}</span>
                <span className="gm-tab-bar" aria-hidden="true">
                  <i ref={(el) => { bars.current[i] = el }} />
                </span>
              </button>
            ))}
          </div>
          <div className="gm-panel" role="tabpanel" id="gm-panel" aria-labelledby={`gm-tab-${active}`} tabIndex={0}>
            <div className="gm-panel-copy">
              <p className="gm-kicker-text">{COPY.stationOf(active + 1, STEPS.length)} · {step.part}</p>
              <h3 key={active} className="gm-panel-title">{step.name}</h3>
              <p key={`t${active}`} className="gm-panel-text">{step.text}</p>
            </div>
            {MACHINE && (
              <figure className="gm-photo">
                <Img key={step.photo} name={step.photo} alt={`${MACHINE.name}, ${MACHINE.kind.toLowerCase()}, at BROHPACKS`} />
                <figcaption>{MACHINE.name}</figcaption>
              </figure>
            )}
            {MACHINE && (
              <p className="gm-photo-note"><strong>{COPY.photoLabel}.</strong> {COPY.photoNote}</p>
            )}
          </div>
        </Reveal>

        <Reveal className="panel gm-pharma" delay={STAGGER}>
          <div>
            <Eyebrow>{PHARMA.eyebrow}</Eyebrow>
            <h3 className="gm-pharma-title">{PHARMA.title}</h3>
            <p className="lead">{PHARMA.lead}</p>
            <ul className="gm-benefits">
              {PHARMA.benefits.map((b) => (
                <li key={b.title}><span className="gm-check" aria-hidden="true">✓</span><span><strong>{b.title}</strong>{b.text}</span></li>
              ))}
            </ul>
          </div>
          <div className="gm-spec-col">
            <dl className="specs gm-specs">
              {PHARMA.specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v ?? PHARMA.tbcText}</dd></div>)}
            </dl>
            <a href={`#${PHARMA.ctaTarget}`} className="btn tape-btn" onClick={goQuote}>{PHARMA.cta} →</a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
