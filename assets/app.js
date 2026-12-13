const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const money = n => BRAND.currency + n.toLocaleString("en-IN");
const find = id => PRODUCTS.find(p => p.id === id);
const page = document.body.dataset.page;

const store = {
  get(key) {
    try { const v = JSON.parse(localStorage.getItem("ml-" + key)); return Array.isArray(v) ? v : []; }
    catch { return []; }
  },
  set(key, v) { try { localStorage.setItem("ml-" + key, JSON.stringify(v)); } catch {} },
};
let cart = store.get("cart").filter(i => find(i.id));
let wish = store.get("wish").filter(find);
let promoOn = false;
try { promoOn = sessionStorage.getItem("ml-promo") === "1"; } catch {}

function totals() {
  const sub = cart.reduce((s, i) => s + find(i.id).price * i.qty, 0);
  const off = promoOn ? Math.round(sub * BRAND.promo.off) : 0;
  const ship = !sub || sub >= BRAND.freeShipping ? 0 : BRAND.shippingFee;
  return { sub, off, ship, total: sub - off + ship };
}

/* ---------- layout ---------- */
const NAV = [["index.html", "Home"], ["shop.html", "Shop"], ["shop.html?cat=festive", "Festive"], ["lookbook.html", "Lookbook"], ["about.html", "About"]];
const here = page === "shop" && new URLSearchParams(location.search).get("cat") === "festive" ? "shop.html?cat=festive" : page + ".html";
const tick = `<span>Free shipping over ${money(BRAND.freeShipping)}</span><span>✦</span><span>The festive edit is live</span><span>✦</span><span>Use ${BRAND.promo.code} for 10% off</span><span>✦</span><span>Easy 7 day returns</span><span>✦</span>`;

document.body.insertAdjacentHTML("afterbegin", `
<div class="ticker"><div class="marquee">${tick}${tick}${tick}${tick}</div></div>
<header><nav class="wrap nav">
  <button class="burger" aria-label="Menu" aria-expanded="false">☰</button>
  <a class="logo" href="index.html">${BRAND.name}<i>✦</i></a>
  <div class="links">${NAV.map(([h, t]) => `<a href="${h}" ${h === here ? 'aria-current="page"' : ""}>${t}</a>`).join("")}</div>
  <div class="tools">
    <a class="pill wish-pill" href="shop.html?cat=saved" aria-label="Saved items">♡<span class="txt">Saved</span><b id="wishCount"></b></a>
    <button class="pill" id="openBag">Bag <b id="bagCount"></b></button>
  </div>
</nav></header>`);

document.body.insertAdjacentHTML("beforeend", `
<footer><div class="wrap foot">
  <div><h3>${BRAND.name}✦</h3><p class="muted">Clothes for slow mornings,<br>late nights and everything between.</p></div>
  <div><b>Shop</b><a href="shop.html?cat=festive">Festive edit</a><a href="shop.html?cat=tees">Tees</a><a href="shop.html?cat=hoodies">Hoodies</a><a href="shop.html?cat=bottoms">Bottoms</a></div>
  <div><b>Brand</b><a href="about.html">Our story</a><a href="lookbook.html">Lookbook</a></div>
  <div><b>Help</b><a href="about.html#faq">Shipping</a><a href="about.html#faq">Returns</a><a href="about.html#faq">FAQ</a></div>
</div><div class="wordmark">${BRAND.name}</div></footer>
<div id="bag"><div class="shade"></div><aside class="drawer" aria-label="Your bag">
  <div class="total"><h3>Your bag</h3><button data-close aria-label="Close bag">✕</button></div>
  <div id="ship"></div><div class="items" id="items"></div><div id="bagFoot"></div>
</aside></div>
<div class="toast" role="status"></div>
<dialog id="quickAdd" aria-label="Choose a size"></dialog>`);

let toastTimer;
function toast(msg) {
  const t = $(".toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}

const lines = () => cart.map((i, n) => {
  const p = find(i.id);
  return `<div class="line">${art(p, i.color)}<div><a href="product.html?id=${p.id}"><b>${p.name}</b></a><br><span class="muted">${i.size}</span> <span class="dot" style="display:inline-block;vertical-align:middle;background:${i.color}"></span><br>
    <span class="qty"><button data-qty="${n}" data-d="-1" aria-label="Decrease">−</button>${i.qty}<button data-qty="${n}" data-d="1" aria-label="Increase">+</button></span></div>
    <div><b>${money(p.price * i.qty)}</b><br><button class="muted" data-remove="${n}">Remove</button></div></div>`;
}).join("");

const summary = () => {
  const t = totals();
  return `<div class="total"><span>Subtotal</span><span>${money(t.sub)}</span></div>
    ${t.off ? `<div class="total"><span>${BRAND.promo.code}</span><span>−${money(t.off)}</span></div>` : ""}
    <div class="total"><span>Shipping</span><span>${t.ship ? money(t.ship) : "Free"}</span></div>
    <div class="total"><h3>Total</h3><h3>${money(t.total)}</h3></div>`;
};

const empty = `<p class="muted">Your bag is empty. Suspiciously empty.</p><br><a class="btn" href="shop.html">Start shopping</a>`;

function refresh() {
  const t = totals(), left = BRAND.freeShipping - t.sub;
  $("#bagCount").textContent = cart.reduce((s, i) => s + i.qty, 0);
  $("#wishCount").textContent = wish.length;
  $("#ship").innerHTML = `<small>${left > 0 ? `${money(left)} away from free shipping` : "You unlocked free shipping 🎉"}</small><div class="bar"><i style="width:${Math.min(100, t.sub / BRAND.freeShipping * 100)}%"></i></div>`;
  $("#items").innerHTML = cart.length ? lines() : empty;
  $("#bagFoot").innerHTML = cart.length ? `${summary()}<a class="btn full lime" href="checkout.html">Checkout</a><p style="text-align:center;margin-top:8px"><a href="cart.html"><u>View full bag</u></a></p>` : "";
  if (page === "cart") renderCart();
  if (page === "checkout" && $("#sum")) $("#sum").innerHTML = lines() + summary();
}

function addToBag(id, size, color) {
  const hit = cart.find(i => i.id === id && i.size === size && i.color === color);
  if (hit) hit.qty = Math.min(10, hit.qty + 1); else cart.push({ id, size, color, qty: 1 });
  store.set("cart", cart); refresh();
  toast(`${find(id).name} (${size}) is in your bag`);
}

const price = p => `<span>${p.was ? `<span class="was">${money(p.was)}</span>` : ""}${money(p.price)}</span>`;
const card = p => `<article class="card reveal">
  <div class="thumb"><a href="product.html?id=${p.id}">${art(p)}</a>
    ${p.tag ? `<span class="tag">${p.tag}</span>` : ""}
    <button class="heart" data-wish="${p.id}" aria-label="Save ${p.name}" aria-pressed="${wish.includes(p.id)}">♡</button>
    <div class="quick">${p.sizes.map(s => `<button data-add="${p.id}" data-size="${s}">${s}</button>`).join("")}</div>
    <button class="plus" data-sheet="${p.id}" aria-label="Add ${p.name} to bag">＋</button>
  </div>
  <div class="meta"><a href="product.html?id=${p.id}">${p.name}</a>${price(p)}</div>
  <div class="dots">${p.colors.map(c => `<span class="dot" style="background:${c}"></span>`).join("")}</div>
</article>`;

const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .08 });
const reveal = () => $$(".reveal:not(.in)").forEach(el => io.observe(el));

/* ---------- pages ---------- */
function renderHome() {
  $("#heroArt").insertAdjacentHTML("beforeend", art(find("varsity-jacket")));
  $$("[data-art]").forEach(el => el.insertAdjacentHTML("beforeend", art(find(el.dataset.art), undefined, true)));
  $(".hero-copy").insertAdjacentHTML("beforeend", mandala());
  $("#craft").innerHTML = [
    ["छपाई", "Block print", "Small repeat motifs, inspired by hand carved wooden blocks."],
    ["बंधेज", "Bandhani", "Dotted patterns that nod to the tie and dye drapes of the west."],
    ["झरोखा", "Jharokha", "Palace window arches that frame everything we make."],
  ].map(([hi, name, text]) => `<div class="tile reveal">${mandala()}<span class="deva" lang="hi">${hi}</span><h3>${name}</h3><p>${text}</p></div>`).join("");
  $("#festive").innerHTML = PRODUCTS.filter(p => p.cat === "festive").map(card).join("");
  $("#trending").innerHTML = ["static-hoodie", "parachute-cargo", "cloud-tee", "slip-dress"].map(id => card(find(id))).join("");
}

function renderShop() {
  const params = new URLSearchParams(location.search);
  const cats = ["all", ...new Set(PRODUCTS.map(p => p.cat)), "saved"];
  let cat = cats.includes(params.get("cat")) ? params.get("cat") : "all";
  $("#chips").innerHTML = cats.map(c => `<button class="chip" data-cat="${c}">${c[0].toUpperCase() + c.slice(1)}</button>`).join("");
  const draw = () => {
    const q = $("#search").value.trim().toLowerCase(), sort = $("#sort").value;
    const list = PRODUCTS.filter(p => (cat === "all" || (cat === "saved" ? wish.includes(p.id) : p.cat === cat)) && p.name.toLowerCase().includes(q));
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    $$("[data-cat]").forEach(b => b.setAttribute("aria-pressed", b.dataset.cat === cat));
    $("#count").textContent = `${list.length} piece${list.length === 1 ? "" : "s"}`;
    $("#products").innerHTML = list.map(card).join("") || `<p class="muted">${cat === "saved" && !q ? "Nothing saved yet. Tap ♡ on anything you like." : "No matches. Try another word."}</p>`;
    reveal();
  };
  $("#chips").onclick = e => { const b = e.target.closest("[data-cat]"); if (b) { cat = b.dataset.cat; draw(); } };
  $("#search").oninput = $("#sort").onchange = draw;
  document.addEventListener("wishchange", () => cat === "saved" && draw());
  draw();
}

function renderProduct() {
  const p = find(new URLSearchParams(location.search).get("id")) || PRODUCTS[0];
  let color = p.colors[0], size = p.sizes.length === 1 ? p.sizes[0] : null;
  document.title = `${p.name} · ${BRAND.name}`;
  $("#pdp").innerHTML = `
  <div class="thumb" id="big">${art(p)}</div>
  <div>
    <p class="crumbs muted"><a href="index.html">Home</a> / <a href="shop.html">Shop</a> / <a href="shop.html?cat=${p.cat}">${p.cat}</a></p>
    <h1>${p.name}</h1>
    <div class="price">${price(p)}</div>
    <p>${p.desc}</p>
    <div class="label">Colour</div>
    <div class="row">${p.colors.map((c, i) => `<button class="dot" style="background:${c}" data-color="${c}" aria-label="Colour ${i + 1}" aria-pressed="${!i}"></button>`).join("")}</div>
    <div class="label"><span>Size</span>${p.sizes.length > 1 ? `<button id="guide"><u>Size guide</u></button>` : ""}</div>
    <div class="sizes">${p.sizes.map(s => `<button class="chip" data-pick="${s}" aria-pressed="${s === size}">${s}</button>`).join("")}</div>
    <div class="row" style="margin:24px 0">
      <button class="btn" id="add" style="flex:1">Add to bag</button>
      <button class="btn alt" data-wish="${p.id}" aria-pressed="${wish.includes(p.id)}">♡ Save</button>
    </div>
    <details open><summary>Fit and fabric</summary><p>Designed relaxed. Take your usual size for the intended fit, or one down for a closer one.</p></details>
    <details><summary>Care</summary><p>Cold wash inside out. Dry in shade. Do not iron on prints.</p></details>
    <details><summary>Shipping and returns</summary><p>Ships in 2 to 3 days. Returns accepted within 7 days, unworn with tags.</p></details>
  </div>`;
  document.body.insertAdjacentHTML("beforeend", `<div class="buybar"><div><b>${p.name}</b><span>${money(p.price)}</span></div><button class="btn" id="add2">Add to bag</button></div>`);
  const bar = () => $(".buybar").classList.toggle("on", $("#add").getBoundingClientRect().bottom < 70);
  addEventListener("scroll", bar, { passive: true });
  $("#add2").onclick = () => {
    if (size) return addToBag(p.id, size, color);
    toast("Pick a size first 👀");
    $(".sizes").scrollIntoView({ block: "center" });
  };
  $("#pdp").addEventListener("click", e => {
    const c = e.target.closest("[data-color]"), s = e.target.closest("[data-pick]");
    if (c) { color = c.dataset.color; $("#big").innerHTML = art(p, color); $$("[data-color]").forEach(b => b.setAttribute("aria-pressed", b === c)); }
    if (s) { size = s.dataset.pick; $$("[data-pick]").forEach(b => b.setAttribute("aria-pressed", b === s)); }
    if (e.target.id === "guide") $("#sizeGuide").showModal();
    if (e.target.id === "add") size ? addToBag(p.id, size, color) : toast("Pick a size first 👀");
  });
  const related = PRODUCTS.filter(x => x.id !== p.id).sort((a, b) => (b.cat === p.cat) - (a.cat === p.cat)).slice(0, 4);
  $("#related").innerHTML = related.map(card).join("");
}

function renderCart() {
  $("#cartPage").innerHTML = cart.length
    ? `<div class="two"><div>${lines()}</div><div class="box">${summary()}
        <form id="promo" class="row" style="margin:12px 0;flex-wrap:nowrap"><input class="field" name="code" placeholder="Promo code" aria-label="Promo code"><button class="btn alt">Apply</button></form>
        <a class="btn lime full" href="checkout.html">Checkout</a></div></div>`
    : `<div>${empty}</div>`;
}

function renderCheckout() {
  if (!cart.length) { $("#checkout").innerHTML = `<div>${empty}</div>`; return; }
  $("#order").addEventListener("submit", e => {
    e.preventDefault(); // Demo only: nothing is sent or charged.
    const id = "ML-" + Math.floor(100000 + Math.random() * 900000);
    cart = []; promoOn = false; store.set("cart", cart);
    try { sessionStorage.removeItem("ml-promo"); } catch {}
    $("#checkout").className = "";
    $$(".steps li").forEach((li, i) => i === 2 ? li.setAttribute("aria-current", "step") : li.removeAttribute("aria-current"));
    $("#checkout").innerHTML = `<div class="tile news"><h2>Order placed <em>(demo)</em></h2><p>Reference ${id}. No payment was taken and nothing was sent.</p><br><a class="btn lime" href="shop.html">Keep shopping</a></div>`;
    refresh(); scrollTo(0, 0);
  });
}

function renderLookbook() {
  $$("[data-look]").forEach(el => el.innerHTML = el.dataset.look.split(",").map(id => `<a href="product.html?id=${id}">${art(find(id))}</a>`).join(""));
}

/* ---------- events ---------- */
let opener;
const setBag = open => {
  const was = $("#bag").classList.contains("open");
  if (open === was) return;
  $("#bag").classList.toggle("open", open);
  document.body.style.overflow = open ? "hidden" : "";
  $$("main, header, footer, .buybar").forEach(el => el.inert = open);
  if (open) { opener = document.activeElement; setTimeout(() => $("[data-close]").focus(), 60); } else opener?.focus();
};
function sheet(id) {
  const p = find(id);
  if (p.sizes.length === 1) return addToBag(id, p.sizes[0], p.colors[0]);
  const box = $("#quickAdd");
  box.innerHTML = `<div class="sheet-top">${art(p)}<div><b>${p.name}</b><br>${price(p)}</div></div>
    <p class="label">Pick a size</p><div class="sizes">${p.sizes.map(s => `<button class="chip" data-add="${id}" data-size="${s}">${s}</button>`).join("")}</div>
    <form method="dialog"><button class="btn alt full">Cancel</button></form>`;
  box.showModal();
}
addEventListener("scroll", () => $("header").classList.toggle("stuck", scrollY > 30), { passive: true });

document.addEventListener("click", e => {
  if (e.target.id === "quickAdd") return e.target.close();
  const t = e.target.closest("button, .shade");
  if (!t) return;
  const d = t.dataset;
  if (t.id === "openBag") setBag(true);
  if (t.matches(".shade, [data-close]")) setBag(false);
  if (t.matches(".burger")) t.setAttribute("aria-expanded", $(".links").classList.toggle("show"));
  if (d.sheet) sheet(d.sheet);
  if (d.add) { $("#quickAdd").close(); addToBag(d.add, d.size, find(d.add).colors[0]); }
  if (d.wish) {
    wish = wish.includes(d.wish) ? wish.filter(x => x !== d.wish) : [...wish, d.wish];
    store.set("wish", wish);
    $$(`[data-wish="${d.wish}"]`).forEach(b => b.setAttribute("aria-pressed", wish.includes(d.wish)));
    refresh(); document.dispatchEvent(new Event("wishchange"));
  }
  if (d.qty !== undefined) {
    const i = cart[+d.qty];
    i.qty = Math.min(10, i.qty + +d.d);
    if (i.qty < 1) cart.splice(+d.qty, 1);
    store.set("cart", cart); refresh();
  }
  if (d.remove !== undefined) { cart.splice(+d.remove, 1); store.set("cart", cart); refresh(); }
});
document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  setBag(false);
  $(".links").classList.remove("show");
  $(".burger").setAttribute("aria-expanded", "false");
});
document.addEventListener("submit", e => {
  if (e.target.id === "news") { e.preventDefault(); e.target.reset(); toast("You're on the list ✦ (demo)"); }
  if (e.target.id === "promo") {
    e.preventDefault();
    promoOn = e.target.code.value.trim().toUpperCase() === BRAND.promo.code;
    try { sessionStorage.setItem("ml-promo", promoOn ? "1" : "0"); } catch {}
    refresh(); toast(promoOn ? "10% off applied" : "That code didn't work");
  }
});

({ index: renderHome, shop: renderShop, product: renderProduct, cart: renderCart, checkout: renderCheckout, lookbook: renderLookbook })[page]?.();
refresh();
reveal();
