/* SUWORA BEAUTY demo storefront. */

/* ===== EDIT YOUR PRODUCTS HERE =====
   image: "" shows a placeholder. To use a photo, put the file in the same
   folder and write e.g. image: "brush-set.jpg" (or a full https:// link). */
const PRODUCTS = [
  {id:1, name:"SUWORA Luxe Makeup Brush Set", price:599, category:"Makeup Tools", desc:"A refined set of soft brushes for face and eyes.", image:""},
  {id:2, name:"SUWORA Beauty Pouch", price:399, category:"Storage", desc:"A sleek pouch for your daily essentials.", image:""},
  {id:3, name:"Satin Scrunchie Collection", price:299, category:"Hair", desc:"Gentle satin scrunchies in soft, elegant shades.", image:""},
  {id:4, name:"Makeup Sponge Set", price:349, category:"Makeup Tools", desc:"Soft sponges for a smooth, even blend.", image:""},
  {id:5, name:"Premium Hair Claw Clips", price:349, category:"Hair", desc:"Strong, stylish clips for effortless updos.", image:""},
  {id:6, name:"Vanity Organizer", price:799, category:"Storage", desc:"Keep your vanity tidy and beautiful.", image:""},
  {id:7, name:"Beauty Headband Set", price:399, category:"Hair", desc:"Comfortable headbands for skincare and makeup.", image:""},
  {id:8, name:"Travel Makeup Mirror", price:499, category:"Travel", desc:"A compact mirror for touch-ups on the go.", image:""},
  {id:9, name:"Luxury Brush Holder", price:449, category:"Makeup Tools", desc:"Display your brushes in style.", image:""},
  {id:10, name:"Mini Jewellery Organizer", price:699, category:"Storage", desc:"Small-space storage for rings, earrings and chains.", image:""}
];

const $ = (s) => document.querySelector(s);
const money = (n) => "₹" + n.toLocaleString("en-IN");

/* localStorage helpers (safe if storage is blocked) */
const load = (k) => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

let cart = load("suwora_cart");   // { productId: quantity }
let wish = load("suwora_wish");   // { productId: true }
let category = "All", query = "";

/* ----- Product grid ----- */
function cardHTML(p) {
  const media = p.image
    ? `<img src="${p.image}" alt="${p.name}" loading="lazy">`
    : `<div class="ph" role="img" aria-label="${p.name} image placeholder"><div><span>S</span><br><small>${p.category}</small></div></div>`;
  const on = wish[p.id];
  return `<article class="card">
    <div class="media">${media}
      <button class="heart ${on ? "on" : ""}" data-wish="${p.id}" aria-pressed="${!!on}" aria-label="${on ? "Remove from" : "Add to"} wishlist">${on ? "♥" : "♡"}</button>
    </div>
    <div class="info"><h3>${p.name}</h3><p>${p.desc}</p><div class="price">${money(p.price)}</div>
    <button class="add" data-add="${p.id}">Add to Cart</button></div></article>`;
}

function renderGrid() {
  const q = query.trim().toLowerCase();
  const list = PRODUCTS.filter(p =>
    (category === "All" || p.category === category) &&
    (!q || (p.name + " " + p.desc + " " + p.category).toLowerCase().includes(q)));
  $("#grid").innerHTML = list.map(cardHTML).join("");
  $("#empty").hidden = list.length > 0;
}

function renderFilters() {
  const cats = ["All", ...new Set(PRODUCTS.map(p => p.category))];
  $("#filters").innerHTML = cats.map(c =>
    `<button class="chip ${c === category ? "active" : ""}" data-cat="${c}">${c}</button>`).join("");
}

/* ----- Cart ----- */
function renderCart() {
  const ids = Object.keys(cart);
  let total = 0, count = 0;
  $("#cartItems").innerHTML = ids.length ? ids.map(id => {
    const p = PRODUCTS.find(x => x.id == id); if (!p) return "";
    const q = cart[id]; total += p.price * q; count += q;
    return `<div class="item"><div><strong>${p.name}</strong>
      <div class="qty"><button data-dec="${id}" aria-label="Decrease quantity">−</button><span>${q}</span><button data-inc="${id}" aria-label="Increase quantity">+</button></div></div>
      <div style="text-align:right">${money(p.price * q)}<br><button class="rm" data-rm="${id}">Remove</button></div></div>`;
  }).join("") : "<p style='padding:2rem 0;text-align:center'>Your cart is empty.</p>";
  $("#subtotal").textContent = money(total);
  $("#cartCount").textContent = count;
  save("suwora_cart", cart);
}

function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 1800);
}

function openCart(open) {
  $("#drawer").classList.toggle("open", open);
  $("#drawer").setAttribute("aria-hidden", !open);
  $("#overlay").hidden = !open;
}

/* ----- Events ----- */
document.addEventListener("click", (e) => {
  const t = e.target.closest("button, a");
  if (!t) return;
  const d = t.dataset;
  if (d.add) { cart[d.add] = (cart[d.add] || 0) + 1; renderCart(); toast("Added to demo cart"); }
  else if (d.inc) { cart[d.inc]++; renderCart(); }
  else if (d.dec) { if (--cart[d.dec] <= 0) delete cart[d.dec]; renderCart(); }
  else if (d.rm) { delete cart[d.rm]; renderCart(); }
  else if (d.wish) { wish[d.wish] ? delete wish[d.wish] : (wish[d.wish] = true); save("suwora_wish", wish); renderGrid(); }
  else if (d.cat && t.classList.contains("chip")) { category = d.cat; renderFilters(); renderGrid(); }
  else if (d.cat && t.classList.contains("coll")) { category = d.cat; query = ""; $("#search").value = ""; renderFilters(); renderGrid(); }
  if (t.closest("#navLinks")) closeMenu();
});

$("#search").addEventListener("input", (e) => { query = e.target.value; renderGrid(); });
$("#searchBtn").addEventListener("click", () => { $("#shop").scrollIntoView(); setTimeout(() => $("#search").focus(), 500); });
$("#cartBtn").addEventListener("click", () => openCart(true));
$("#closeCart").addEventListener("click", () => openCart(false));
$("#overlay").addEventListener("click", () => openCart(false));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") openCart(false); });

/* Mobile menu */
function closeMenu() { $("#navLinks").classList.remove("open"); $("#menuBtn").setAttribute("aria-expanded", "false"); }
$("#menuBtn").addEventListener("click", () => {
  const o = $("#navLinks").classList.toggle("open");
  $("#menuBtn").setAttribute("aria-expanded", o);
});

/* Scroll reveal */
const io = "IntersectionObserver" in window
  ? new IntersectionObserver((en) => en.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), {threshold: .12})
  : null;
document.querySelectorAll(".reveal").forEach(el => io ? io.observe(el) : el.classList.add("in"));

/* Start */
renderFilters(); renderGrid(); renderCart();
