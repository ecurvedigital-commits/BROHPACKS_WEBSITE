/* CSS 3D carton. `open` 0..1 swings the four flaps. `skin` prints a design
   on the outside; `className` lets a parent switch on flap tweening. */
export function Box3D({ open = 0, w = 300, h = 210, d = 240, rx = -22, ry = -32, variant = '', skin = '', brand = true, className = '', children }) {
  const a = -90 - open * 140
  return (
    <div className={`box3d ${variant ? `box-${variant}` : ''} ${skin ? `skin-${skin}` : ''} ${className}`} style={{ width: w, height: h, transform: `rotateX(${rx}deg) rotateY(${ry}deg)` }}>
      <div className="face front" style={{ width: w, height: h, transform: `translateZ(${d / 2}px)` }}>
        {brand && <div className="print"><img src="/img/logo-mark.png" alt="" width="209" height="304" /><div><b>BROHPACKS</b><small>PRIVATE LIMITED</small></div></div>}
      </div>
      <div className="face inner" style={{ width: w, height: h, transform: `translateZ(${-d / 2}px)` }} />
      {[-1, 1].map((s) => (
        <div key={s} className="face side" style={{ width: d, height: h, left: (w - d) / 2, transform: `translateX(${(s * w) / 2}px) rotateY(${s * 90}deg)` }}>
          {s === 1 && brand && <span className="stamp">QUALITY<br />TESTED</span>}
        </div>
      ))}
      <div className="face inner" style={{ width: w, height: d, top: (h - d) / 2, transform: `translateY(${h / 2}px) rotateX(90deg)` }} />
      {children}
      {[-1, 1].map((s) => (
        <div key={`s${s}`} className="flap" style={{ width: d, height: w / 2, left: (w - d) / 2, top: 1, transform: `translateX(${(s * w) / 2}px) rotateY(${s * 90}deg) rotateX(${a}deg)` }} />
      ))}
      <div className="flap taped" style={{ width: w, height: d / 2, transform: `translateZ(${-d / 2}px) rotateX(${-a}deg)` }} />
      <div className="flap taped" style={{ width: w, height: d / 2, transform: `translateZ(${d / 2}px) rotateX(${a}deg)` }} />
    </div>
  )
}

const iso = (x, y, w, h, d, top, left, right) => (
  <g stroke="#7a4f2a" strokeWidth="1" strokeLinejoin="round">
    <path d={`M${x} ${y}l${w} ${w / 2}v${h}l${-w} ${-w / 2}z`} fill={left} />
    <path d={`M${x + w} ${y + w / 2}l${d} ${-d / 2}v${h}l${-d} ${d / 2}z`} fill={right} />
    <path d={`M${x} ${y}l${d} ${-d / 2}l${w} ${w / 2}l${-d} ${d / 2}z`} fill={top} />
  </g>
)

export function ProductArt({ kind }) {
  const kraft = ['#d3a975', '#b98a5b', '#9d7044']
  return (
    <svg viewBox="0 0 320 260" role="img" aria-label={`${kind} packaging illustration`}>
      <ellipse cx="165" cy="225" rx="135" ry="22" fill="#000" opacity=".1" />
      {kind === 'carton' && <>{iso(70, 90, 100, 90, 80, ...kraft)}<path d="M120 115l80-40 M170 140v30" stroke="#e8c99b" strokeWidth="12" fill="none" /></>}
      {kind === 'folding' && <>{iso(62, 65, 55, 115, 45, '#fff', '#f1ece3', '#d8d0c2')}{iso(155, 100, 60, 80, 50, '#fff', '#2f7fe0', '#1f5fb0')}<path d="M70 110l40 20 M70 128l30 15" stroke="#f28c28" strokeWidth="7" /></>}
      {kind === 'printed' && ['#2f7fe0', '#f5c518', '#e5484d', '#30a46c'].map((c, i) => (
        <g key={c} transform={`rotate(${i * 13 - 20} 160 220)`}><rect x="115" y="55" width="95" height="140" rx="4" fill="#fff" stroke="#c9bfae" /><rect x="115" y="55" width="95" height="28" fill={c} /><path d="M128 105h68M128 122h68M128 139h45" stroke="#8b8275" strokeWidth="5" /></g>
      ))}
      {kind === 'laminated' && <>{iso(75, 85, 90, 95, 75, '#3a3f4b', '#262a34', '#181b22')}<path d="M90 110l20 90 M115 120l20 90" stroke="#fff" strokeWidth="9" opacity=".18" /></>}
      {kind === 'foil' && <>{iso(75, 85, 90, 95, 75, '#2b2622', '#1d1916', '#110f0d')}<path d="M120 125l22 24-22 24-22-24z" fill="none" stroke="#e3bd62" strokeWidth="4" /><path d="M182 148l58-29" stroke="#e3bd62" strokeWidth="6" /></>}
      {kind === 'diecut' && <g fill="#d8b282" stroke="#7a4f2a" strokeWidth="1.5"><path d="M70 90h40l8-30h44l8 30h40l8-30h44l8 30h22v80h-22l-8 30h-44l-8-30h-40l-8 30h-44l-8-30H70l-22-15v-50z" /><path d="M110 90v80M170 90v80M222 90v80M110 90h160M110 170h160" strokeDasharray="6 5" fill="none" /></g>}
    </svg>
  )
}

export function LineShape({ shape }) {
  const box = (x, y, k) => <g key={k} transform={`translate(${x} ${y})`}>{iso(0, 30, 48, 55, 40, '#d3a975', '#b98a5b', '#9d7044')}</g>
  return (
    <svg viewBox="0 0 260 160" className="shape" aria-hidden="true">
      {shape === 'stack' && [0, 1, 2, 3, 4, 5].map((i) => <g key={i} transform={`translate(0 ${-i * 11})`}>{iso(55, 100, 90, 8, 60, '#d3a975', '#b98a5b', '#9d7044')}</g>)}
      {['sheet', 'printed', 'gloss'].includes(shape) && (
        <g>
          <path d="M30 110L130 60l100 45-100 50z" fill={shape === 'sheet' ? '#d8b282' : '#f8f5ef'} stroke="#7a4f2a" />
          {shape !== 'sheet' && ['#e5484d', '#2f7fe0', '#f5c518'].map((c, i) => <path key={c} d={`M${70 + i * 30} ${108 - i * 3}l45-22 25 12-45 22z`} fill={c} />)}
          {shape === 'gloss' && <path d="M60 108l90-45M110 135l90-45" stroke="#fff" strokeWidth="10" opacity=".7" />}
        </g>
      )}
      {shape === 'blank' && <g fill="#d8b282" stroke="#7a4f2a"><path d="M50 95l40-20-8-18 30-15 18 14 40-20 8 18 30-15 25 30-30 15 12 18-40 20-18-12-40 20 2 18-30 15-18-22-30 10z" /><path d="M90 75l35 45M130 56l35 45M170 36l33 45" strokeDasharray="5 4" /></g>}
      {shape === 'box' && box(85, 20)}
      {shape === 'boxes' && [box(10, 45, 1), box(90, 30, 2), box(165, 50, 3)]}
    </svg>
  )
}
