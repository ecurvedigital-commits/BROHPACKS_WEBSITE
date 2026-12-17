// Contact details are not in the company presentation. Fill these in and they
// appear across the site (footer, contact page, WhatsApp button).
export const CONTACT = {
  phone: '',     // e.g. '+91 98XXXXXXXX'
  whatsapp: '',  // digits only with country code, e.g. '9198XXXXXXXX'
  email: '',     // e.g. 'sales@yourdomain.com'
  address: '',
}

export const COLORS = ['#e5484d', '#f28c28', '#d9a514', '#30a46c', '#2f7fe0', '#8e4ec6']

export const PRODUCTS = [
  { slug: 'product-cartons', art: 'carton', photo: 'ai-p-carton', title: 'Product Cartons', short: 'Cartons', tag: 'Printed Packaging',
    line: 'Printed cartons for every industry, made to suit each company’s product.',
    points: ['Made for any industry and product', 'Clear, accurate and consistent printing', 'Shape and size to suit your brand'],
    size: 'Made to your pack', finish: 'Printed carton board', machine: 'Heidelberg printing presses' },
  { slug: 'folding-cartons', art: 'folding', photo: 'ai-p-folding', title: 'Folding Cartons', short: 'Folding Cartons', tag: 'Folding & Gluing',
    line: 'Folded and glued automatically at high speed, ready to fill.',
    points: ['Die-cut blanks folded and glued in one pass', 'Automatic high-speed line', 'Delivered ready to pack'],
    size: 'To your dieline', finish: 'Folded and glued', machine: 'Bagempam Hi-Speed folder gluer' },
  { slug: 'printed-boxes', art: 'printed', photo: 'ai-p-printed', title: 'Printed Boxes', short: 'Printed Boxes', tag: 'Offset Printing',
    line: 'Sharp multi-colour offset printing on carton board.',
    points: ['Five-colour Heidelberg Speedmaster', 'Two-colour Heidelberg SORMZ', 'Steady brand colours across the run'],
    size: 'Press sheet 52 × 74 cm class', finish: 'Up to five colours', machine: 'Heidelberg Speedmaster SM 74-5' },
  { slug: 'laminated-packs', art: 'laminated', photo: 'ai-p-laminated', title: 'Laminated Packs', short: 'Laminated Packs', tag: 'Lamination',
    line: 'Gloss or matt film for a protective, premium finish.',
    points: ['Protects the printed surface', 'Gloss or matt film', 'Two lamination machines'],
    size: 'To your sheet', finish: 'Gloss or matt film', machine: 'Monu Graphics and roll-fed laminators' },
  { slug: 'foil-stamped-packs', art: 'foil', photo: 'ai-p-foil', title: 'Foil-Stamped Packs', short: 'Foil Packs', tag: 'Die Cutting & Foil',
    line: 'Metallic foil accents that make a brand stand out.',
    points: ['Hot foil stamping with heated plates', 'Temperature-controlled', 'Die punching with custom dies'],
    size: 'To your artwork', finish: 'Metallic hot foil', machine: 'Monu Graphics Classic' },
  { slug: 'die-cut-shapes', art: 'diecut', photo: 'ai-p-diecut', title: 'Custom Die-Cut Shapes', short: 'Die-Cut Shapes', tag: 'Die Cutting & Creasing',
    line: 'Cut and creased to the shape each design needs.',
    points: ['Custom cutting dies', 'Crease lines pressed for clean folding', 'Two Heidelberg cylinder machines'],
    size: 'Up to 56 × 82 cm', finish: 'Die cut and creased', machine: 'Original Heidelberg Cylinder' },
]

export const MACHINES = [
  { name: 'Polar Mohr 92 EMC', kind: 'Programmable Paper Cutting Machine', stage: 'Sheet Cutting', img: 'polar', more: ['polar-plate'],
    text: 'Programmable guillotine cutter. Large board sheets are cut here first, to the exact size the printing press needs.' },
  { name: 'Heidelberg SORMZ', kind: 'Two-Colour Offset Printing Machine, 52 × 74 cm', stage: 'Printing', img: 'sormz', more: ['sormz-plate'],
    text: 'Sheet-fed offset press with two printing units. It prints carton board in two colours in a single pass.' },
  { name: 'Heidelberg Speedmaster SM 74-5', kind: 'Five-Colour Offset Printing Press', stage: 'Printing', img: 'speedmaster', more: ['speedmaster-logo', 'sm-plate'],
    text: 'The main press for multi-colour packaging. Five printing units give sharp artwork and steady brand colours.' },
  { name: 'Heidelberg Sheet Feeder', kind: 'Sheet Feeder Unit', stage: 'Printing', img: 'sheet-feeder', more: [],
    text: 'Lifts board sheets from the pile with a suction head and sends them one by one into the press.' },
  { name: 'Monu Graphics Laminator', kind: 'Film Lamination Machine', stage: 'Lamination', img: 'laminator', more: ['laminator-close', 'film-unwind'],
    text: 'Applies a thin gloss or matt film to the printed sheet, protecting the print and giving a premium finish.' },
  { name: 'Roll-Fed Laminator', kind: 'Roll-Fed Lamination Machine', stage: 'Lamination', img: 'rollfed-belts', more: ['rollfed'],
    text: 'A second laminating machine, fed from large rolls. Red belts carry the sheets through while the film is bonded on.' },
  { name: 'Heidelberg Cylinder 56 × 82', kind: 'Die-Cutting & Creasing Machine', stage: 'Die Cutting & Foil', img: 'cylinder-5682', more: ['plate-5682'],
    text: 'Cylinder press fitted with cutting dies. Cuts printed sheets into carton shapes and presses the crease lines.' },
  { name: 'Heidelberg Cylinder 54 × 72', kind: 'Die-Cutting & Creasing Machine', stage: 'Die Cutting & Foil', img: 'cylinder-5472', more: ['plate-5472'],
    text: 'Our second Original Heidelberg Cylinder for die cutting and creasing.' },
  { name: 'Monu Graphics Classic', kind: 'Die Punching & Hot Foil Stamping Machine', stage: 'Die Cutting & Foil', img: 'foil-classic', more: [],
    text: 'Flatbed machine that punches cartons with custom dies and stamps metallic foil using heated plates.' },
  { name: 'Bagempam Hi-Speed Folder Gluer', kind: 'Automatic Carton Folding & Gluing Machine', stage: 'Folding & Gluing', img: 'folder-gluer', more: ['folder-close'],
    text: 'The last step: die-cut blanks are folded and glued automatically, delivering finished cartons ready to pack.' },
]

export const STEPS = [
  { title: 'Sheet cutting', label: 'Board to press size', text: 'Wrapped reams leave our store and are cut on the Polar Mohr 92 EMC to the exact size the press needs.' },
  { title: 'Printing', label: 'Two and five colour', text: 'Offset printing on Heidelberg presses, including the five-colour Speedmaster SM 74-5.' },
  { title: 'Lamination', label: 'Gloss or matt', text: 'A thin film is bonded to the printed sheet to protect it and give a premium finish.' },
  { title: 'Die cutting & foil', label: 'Cut, crease, stamp', text: 'Heidelberg cylinders cut and crease. The Monu Graphics Classic punches and hot-foil stamps.' },
  { title: 'Folding & gluing', label: 'Ready to fill', text: 'The Bagempam Hi-Speed folder gluer turns flat blanks into finished cartons.' },
]

export const LINE = [
  { tag: 'Store', title: 'Board sheets arrive', img: 'board-stock', ai: 'ai-store', shape: 'stack', text: 'Paper and board arrive in wrapped reams and are stacked on pallets in our store.' },
  { tag: 'Cutter', title: 'Cut to press size', img: 'polar', ai: 'ai-cutter', shape: 'sheet', text: 'The programmable guillotine trims large sheets to the exact size for the press.' },
  { tag: 'Press', title: 'Printed in colour', img: 'speedmaster', ai: 'ai-press', shape: 'printed', text: 'Your artwork and brand colours are printed on the sheet, up to five colours.' },
  { tag: 'Laminator', title: 'Laminated', img: 'laminator', ai: 'ai-laminator', shape: 'gloss', text: 'Gloss or matt film is applied to protect the print.' },
  { tag: 'Die press', title: 'Die-cut and creased', img: 'cylinder-5682', ai: 'ai-diecut', shape: 'blank', text: 'Cutting dies stamp the carton shape and press the fold lines. Foil is added where the design calls for it.' },
  { tag: 'Folder gluer', title: 'Folded and glued', img: 'folder-gluer', ai: 'ai-gluer', shape: 'box', text: 'Blanks are folded and glued automatically at high speed.' },
  { tag: 'Finished goods', title: 'Ready for dispatch', img: 'folder-close', ai: 'ai-dispatch', shape: 'boxes', text: 'Finished cartons, ready to pack your product.' },
]

export const TESTS = [
  { name: 'GSM Testing Machine', what: 'Grammage', unit: 'g/m²', text: 'Checks the weight of paper and board in grams per square metre, so every batch matches the order.' },
  { name: 'Moisture Testing Machine', what: 'Moisture content', unit: '% MC', text: 'Measures moisture in board and paper, so sheets stay flat and stable on the press.' },
  { name: 'Rub Resistant Testing Machine', what: 'Print durability', unit: 'Scuff / Smudge', text: 'Rubs the printed surface to test that ink and coating do not scuff or smudge.' },
  { name: 'BS Testing Machine', what: 'Bursting strength', unit: 'kg/cm²', text: 'Tests bursting strength, the pressure the board takes before it fails.' },
]

export const WHY = [
  { title: 'Print to finished carton', chip: 'In-house', text: 'Printing, lamination, die cutting, foil and folding-gluing, all on our own machines.' },
  { title: 'Heidelberg printing', chip: '5 colours', text: 'Sharp artwork and steady brand colours on the Speedmaster SM 74-5.' },
  { title: 'Every batch tested', chip: '4 lab tests', text: 'GSM, moisture, rub resistance and bursting strength are checked before shipping.' },
  { title: 'Premium finishes', chip: 'Foil + film', text: 'Gloss or matt lamination and metallic hot foil that make a brand stand out.' },
  { title: 'Any industry', chip: 'Custom made', text: 'Cartons in the shape and size each company and product needs.' },
]

export const INDUSTRIES = [
  { name: 'Beauty & Cosmetics', img: 'cat-beauty', text: 'Beauty product cartons with premium finishes.' },
  { name: 'Pharma & Healthcare', img: 'cat-pharma', text: 'Printed cartons for Unoscott, Neeupure, Skymap and more.' },
  { name: 'Food & Beverages', img: 'cat-food', text: 'Cartons that carry your brand on the shelf.' },
  { name: 'FMCG & Personal Care', img: 'cat-fmcg', text: 'Consistent printed packs for everyday products.' },
  { name: 'Electronics & Security', img: 'cat-electronics', text: 'Boxes for Securico, Sparsh CCTV and electrical goods.' },
]

export const CLIENTS = [
  { name: 'Unoscott Pharma Private Limited', word: 'UNOSCOTT' },
  { name: 'Securico Electronics India Limited', img: 'client-securico' },
  { name: 'Samriddhi Automations Private Limited', img: 'client-sparsh' },
  { name: 'Siddhi Plast India', img: 'client-siddhi' },
  { name: 'Pritam Industries Private Limited', word: 'PRITAM' },
  { name: 'Neeupure Pharma Private Limited', word: 'NEEUPURE' },
  { name: 'Skymap Pharmaceuticals Private Limited', img: 'client-skymap' },
]

export const LAYERS = [
  ['Carton board', 'The base sheet, checked for GSM and moisture'],
  ['Offset print', 'Your artwork and brand colours'],
  ['Lamination film', 'Gloss or matt protection'],
  ['Hot foil', 'Metallic accents where the design needs them'],
  ['Die cut & crease', 'The shape and fold lines of your carton'],
]

/* Packaging gallery. These are AI-generated illustrative images of the kinds
   of packs we print, not photos of client work. */
export const GALLERY = [
  { name: 'Medicine cartons', img: 'ai-g-pharma', text: 'Clean, legible pharma cartons for strips, bottles and tubes.' },
  { name: 'Cosmetics boxes', img: 'ai-g-beauty', text: 'Premium boxes for skincare, serums and creams.' },
  { name: 'Food packaging', img: 'ai-g-food', text: 'Tea, cereal, sweets and bakery cartons.' },
  { name: 'Personal care', img: 'ai-g-fmcg', text: 'Soap, toothpaste, shampoo and hair oil cartons.' },
  { name: 'Electronics boxes', img: 'ai-g-electronics', text: 'Printed boxes for cameras, plugs and lighting.' },
  { name: 'Gift and brand packs', img: 'ai-g-gift', text: 'Branded boxes that make the unboxing count.' },
]
