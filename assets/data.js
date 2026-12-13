// Brand, catalogue and artwork. Edit this file to make the store yours.
const BRAND = { name: "moodloop", currency: "₹", freeShipping: 2999, shippingFee: 149, promo: { code: "VIBE10", off: 0.1 } };

// To use a real photo, add image: "assets/photos/tee.jpg" to a product.
const PRODUCTS = [
  { id: "indigo-kurta", name: "Neel Short Kurta", cat: "festive", type: "kurta", price: 1799, colors: ["#28306e", "#b8175c", "#f3ead8"], bg: "#f6d9b8", tag: "Festive", buti: true, desc: "Block print inspired short kurta with a mandarin collar. Jeans by day, jhumkas by night." },
  { id: "ghoomar-skirt", name: "Ghoomar Flare Skirt", cat: "festive", type: "lehenga", price: 2899, was: 3499, colors: ["#b8175c", "#0f6e6e", "#28306e"], bg: "#ffe0a3", tag: "Bestseller", buti: true, desc: "Full circle skirt with a contrast border. Made for twirling, works with a plain tee too." },
  { id: "bandi-jacket", name: "Mehfil Bandi Jacket", cat: "festive", type: "bandi", price: 2599, colors: ["#d4492a", "#6b7a3a", "#28306e"], bg: "#e6ecd2", tag: "New", buti: true, desc: "Nehru collar waistcoat to throw over a kurta or an oversized white shirt." },
  { id: "bandhani-dupatta", name: "Rangrez Dupatta", cat: "festive", type: "dupatta", price: 1199, colors: ["#d4492a", "#b8175c", "#0f6e6e"], bg: "#f7cdd8", buti: true, sizes: ["One size"], desc: "Bandhani inspired dotted drape with tasselled ends. Instant occasion." },
  { id: "cloud-tee", name: "Cloud Nine Tee", cat: "tees", type: "tee", price: 999, colors: ["#fffaf0", "#d9c6f2", "#141413"], bg: "#c4e4ff", tag: "New", print: "soft era", desc: "Boxy, heavyweight 240 GSM cotton tee with a puff print that holds up wash after wash." },
  { id: "static-hoodie", name: "Static Hoodie", cat: "hoodies", type: "hoodie", price: 2499, was: 2999, colors: ["#ffbe3d", "#141413", "#ffc4de"], bg: "#d9c6f2", tag: "Bestseller", print: "offline", desc: "Oversized brushed fleece hoodie with dropped shoulders and a double lined hood." },
  { id: "parachute-cargo", name: "Parachute Cargo", cat: "bottoms", type: "cargo", price: 2199, colors: ["#8a8f6a", "#141413", "#d9d2c1"], bg: "#f0e9da", tag: "Bestseller", desc: "Relaxed ripstop cargos with toggle hems. Wear them wide or cinched." },
  { id: "y2k-jeans", name: "Baggy Y2K Jeans", cat: "bottoms", type: "jeans", price: 2699, colors: ["#6f93c4", "#33415e", "#1d1d1f"], bg: "#ffc4de", desc: "Low slung, wide leg denim with contrast stitching. Rigid cotton that softens with wear." },
  { id: "varsity-jacket", name: "Night Shift Varsity", cat: "outerwear", type: "jacket", price: 3999, colors: ["#ff6b3d", "#1f3d2f", "#141413"], bg: "#ffbe3d", tag: "Drop 04", print: "M", desc: "Wool blend body, contrast sleeves and snap front. The main character layer." },
  { id: "slip-dress", name: "Afterglow Slip Dress", cat: "dresses", type: "dress", price: 1899, colors: ["#ff6b3d", "#d9c6f2", "#141413"], bg: "#ffe0c7", tag: "New", desc: "Bias cut satin midi that layers over a tee or stands on its own." },
  { id: "pleat-skirt", name: "Recess Pleat Skirt", cat: "bottoms", type: "skirt", price: 1499, was: 1899, colors: ["#33415e", "#8d2f3f", "#d9d2c1"], bg: "#c4e4ff", desc: "Knife pleated mini with built in shorts and a side zip." },
  { id: "rib-tank", name: "Everyday Rib Tank", cat: "tees", type: "tank", price: 699, colors: ["#fffaf0", "#ff6b3d", "#8a8f6a"], bg: "#ffbe3d", desc: "Fitted stretch rib tank. Buy one, come back for three." },
  { id: "grandpa-knit", name: "Borrowed Knit", cat: "outerwear", type: "knit", price: 2299, colors: ["#d9c3a0", "#8d2f3f", "#1f3d2f"], bg: "#f0e9da", tag: "Low stock", desc: "Chunky striped sweater with that stolen from grandpa slouch." },
  { id: "jorts", name: "Long Weekend Jorts", cat: "bottoms", type: "shorts", price: 1599, colors: ["#6f93c4", "#1d1d1f", "#d9d2c1"], bg: "#d9c6f2", tag: "New", desc: "Knee length denim shorts with a relaxed leg and raw hem." },
  { id: "dad-cap", name: "Do Not Disturb Cap", cat: "accessories", type: "cap", price: 799, colors: ["#141413", "#ffc4de", "#ffbe3d"], bg: "#ffe0c7", print: "dnd", sizes: ["One size"], desc: "Washed cotton six panel cap with an adjustable strap." },
  { id: "tote", name: "Carry It All Tote", cat: "accessories", type: "tote", price: 599, colors: ["#fffaf0", "#141413", "#d9c6f2"], bg: "#ffc4de", print: "stuff", sizes: ["One size"], desc: "Heavy canvas tote with an inner zip pocket. Fits a 15 inch laptop." },
];
PRODUCTS.forEach(p => p.sizes ||= ["XS", "S", "M", "L", "XL"]);

const SHAPES = {
  kurta: c => `<path d="M162 105 H238 L305 150 L345 300 L305 312 L272 220 L288 430 Q200 442 112 430 L128 220 L95 312 L55 300 L95 150Z" fill="${c}"/><path d="M178 105V88H222V105M200 105V230" fill="none"/><path d="M188 135h.1M188 165h.1M188 195h.1" stroke="#ffbe3d" stroke-width="8" fill="none"/><path d="M113 408Q200 420 287 408" stroke="#ffbe3d" stroke-width="7" fill="none"/>`,
  lehenga: c => `<path d="M158 130 H242 L345 410 Q200 455 55 410Z" fill="${c}"/><path d="M68 375Q200 418 332 375L345 410Q200 455 55 410Z" fill="#ffbe3d"/><path d="M158 150H242M175 152L118 392M192 152L170 405M208 152L230 405M225 152L282 392" fill="none" opacity=".45"/><path d="M225 130q20 30 8 62" fill="none"/><circle cx="233" cy="199" r="8" fill="#ffbe3d"/>`,
  bandi: c => `<path d="M145 115 L180 100 Q200 118 220 100 L255 115 L285 145 Q262 200 285 235 L285 405 L215 415 L200 400 L185 415 L115 405 L115 235 Q138 200 115 145Z" fill="${c}"/><path d="M180 100V88Q200 98 220 88V100M200 115V400M135 320h40M225 320h40" fill="none"/><path d="M190 160h.1M190 200h.1M190 240h.1M190 280h.1" stroke="#ffbe3d" stroke-width="9" fill="none"/>`,
  dupatta: c => `<path d="M130 90 Q200 70 270 90 Q245 200 285 300 L300 405 L215 420 Q190 300 200 220 Q180 320 185 420 L100 405 L118 300 Q155 190 130 90Z" fill="${c}"/><path d="M103 385L184 399M217 399L297 384" stroke="#ffbe3d" stroke-width="10" fill="none"/><path d="M110 408v22M130 411v22M150 414v22M170 417v22M230 417v22M250 414v22M270 411v22M290 408v22" fill="none"/>`,
  tee: c => `<path d="M140 130 Q200 165 260 130 L340 170 L310 245 L275 230 L275 400 Q200 412 125 400 L125 230 L90 245 L60 170Z" fill="${c}"/><path d="M140 130 Q200 165 260 130" fill="none"/>`,
  tank: c => `<path d="M150 120 L172 120 Q176 185 200 185 Q224 185 228 120 L250 120 Q250 195 280 215 L272 400 Q200 412 128 400 L120 215 Q150 195 150 120Z" fill="${c}"/><path d="M160 230V385M185 235V390M215 235V390M240 230V385" opacity=".25" fill="none"/>`,
  hoodie: c => `<path d="M145 150 Q140 75 200 72 Q260 75 255 150 L315 180 L350 370 L305 382 L278 255 L280 410 H120 L122 255 L95 382 L50 370 L85 180Z" fill="${c}"/><path d="M158 148 Q160 98 200 96 Q240 98 242 148 Q200 190 158 148Z" fill="#000" opacity=".18"/><path d="M185 172V225M215 172V225M150 320H250L265 375H135Z" fill="none"/>`,
  knit: c => `<path d="M150 125 Q200 160 250 125 L320 165 L350 370 L305 380 L277 245 L278 390 H122 L123 245 L95 380 L50 370 L80 165Z" fill="${c}"/><path d="M123 250H277M123 285H277M123 320H277" stroke="#fffaf0" stroke-width="12" opacity=".65"/><path d="M122 370H278M150 125Q200 178 250 125" fill="none"/>`,
  jacket: c => `<path d="M148 118 L200 135 L252 118 L305 150 L278 215 L278 395 H122 L122 215 L95 150Z" fill="${c}"/><path d="M95 150 L50 370 L98 382 L122 260 L122 190ZM305 150 L350 370 L302 382 L278 260 L278 190Z" fill="#f3ead8"/><path d="M122 375H278M200 135V395M148 118Q200 175 252 118" fill="none"/>`,
  cargo: c => `<path d="M135 100 H265 L305 420 L232 428 L200 210 L168 428 L95 420Z" fill="${c}"/><path d="M135 122H265M200 122V210M118 250H158V305H112ZM242 250H282L288 305H242ZM97 398L170 406M303 398L230 406" fill="none"/>`,
  jeans: c => `<path d="M138 100 H262 L300 430 H215 L200 220 L185 430 H100Z" fill="${c}"/><path d="M138 125H262M200 125V220M145 125Q150 170 188 165M255 125Q250 170 212 165M112 405H186M214 405H288" fill="none" stroke="#ffd27a" stroke-dasharray="7 5"/>`,
  shorts: c => `<path d="M135 150 H265 L295 370 H218 L200 250 L182 370 H105Z" fill="${c}"/><path d="M135 175H265M200 175V250M108 345H184M216 345H292" fill="none" stroke-dasharray="7 5"/>`,
  skirt: c => `<path d="M140 165 H260 L320 370 Q200 395 80 370Z" fill="${c}"/><path d="M140 190H260M162 190L130 378M185 190L172 383M215 190L228 383M238 190L270 378" fill="none"/>`,
  dress: c => `<path d="M165 75 L170 150 Q200 170 230 150 L235 75 L241 75 L240 150 L260 165 Q238 225 248 250 L305 430 Q200 455 95 430 L152 250 Q162 225 140 165 L160 150 L159 75Z" fill="${c}"/><path d="M170 250Q200 262 230 250M185 265L160 430M220 265L245 420" fill="none" opacity=".4"/>`,
  cap: c => `<path d="M95 285 Q95 150 205 150 Q305 150 310 275 L95 285Z" fill="${c}"/><path d="M95 282 Q200 260 310 275 Q375 300 368 335 Q290 290 95 310Z" fill="${c}"/><path d="M205 150Q160 200 160 280M205 150Q255 200 260 272" fill="none" opacity=".35"/><circle cx="205" cy="148" r="9" fill="${c}"/>`,
  tote: c => `<path d="M150 200 Q150 80 200 80 Q250 80 250 200" fill="none" stroke-width="12"/><path d="M110 185 H290 L305 410 H95Z" fill="${c}"/>`,
};
const PRINT_Y = { tee: 265, hoodie: 265, jacket: 240, cap: 235, tote: 305 };

function isDark(hex) {
  const n = parseInt(hex.slice(1), 16);
  return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 < 120;
}

let artId = 0;
function mandala(cls = "mandala") {
  const ring = (n, make) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${i * 360 / n} 100 100)">${make}</g>`).join("");
  return `<svg class="${cls}" viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width=".8" aria-hidden="true">
    <circle cx="100" cy="100" r="96"/><circle cx="100" cy="100" r="62"/><circle cx="100" cy="100" r="30"/><circle cx="100" cy="100" r="9"/>
    ${ring(32, '<path d="M91 6Q100 -4 109 6"/><circle cx="100" cy="14" r="2"/>')}${ring(16, '<path d="M100 38Q116 22 100 6Q84 22 100 38Z"/>')}${ring(12, '<path d="M100 70Q114 55 100 40Q86 55 100 70Z"/>')}${ring(8, '<path d="M100 91Q108 81 100 70Q92 81 100 91Z"/>')}
  </svg>`;
}

function art(p, color = p.colors[0], transparent = false) {
  if (p.image && !transparent) return `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice"><image href="${p.image}" width="400" height="500" preserveAspectRatio="xMidYMid slice"/></svg>`;
  const text = p.print && PRINT_Y[p.type]
    ? `<text x="${p.type === "jacket" ? 158 : 200}" y="${PRINT_Y[p.type]}" text-anchor="middle" font-family="Instrument Serif, Georgia, serif" font-style="italic" font-size="${p.type === "jacket" ? 52 : 36}" stroke="none" fill="${isDark(color) ? "#fffaf0" : "#141413"}">${p.print}</text>` : "";
  const id = "buti" + ++artId;
  const buti = p.buti ? `<defs><pattern id="${id}" width="30" height="30" patternUnits="userSpaceOnUse"><g fill="#fff3d6" stroke="none" opacity=".75"><circle cx="8" cy="4" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="4" cy="8" r="2"/><circle cx="12" cy="8" r="2"/><circle cx="23" cy="23" r="1.6"/></g></pattern></defs>${SHAPES[p.type](`url(#${id})`).match(/^<path[^>]*>/)[0]}` : "";
  const back = transparent ? "" : `<rect width="400" height="500" fill="${p.bg}"/><path d="M50 455V215C50 130 120 112 160 88Q188 72 200 48Q212 72 240 88C280 112 350 130 350 215V455Z" fill="#fff" opacity=".4"/><path d="M36 462V212C36 118 112 100 154 74Q184 56 200 28Q216 56 246 74C288 100 364 118 364 212V462" fill="none" stroke="#8a5a2b" stroke-width="2" stroke-dasharray="1 9" stroke-linecap="round"/><ellipse cx="200" cy="450" rx="115" ry="12" fill="#000" opacity=".08"/>`;
  return `<svg viewBox="0 0 400 500" role="img" aria-label="${p.name}">${back}<g stroke="#141413" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${SHAPES[p.type](color)}${buti}${text}</g></svg>`;
}
