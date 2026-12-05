const CART_KEY = "radice_cart_v1";
const FREE_SHIPPING_THRESHOLD = 50;
const SHIPPING_COST = 4.9;

const createProduct = (id, name, price, description, variants, category = "Felpe") => ({
  id, name, category, price, description,
  variants: variants.map(([color, ...images]) => ({ color, images }))
});

const products = [
  createProduct("felpa-con-zip", "Felpa con Cappuccio e Zip", 58, "Felpa con zip frontale, disponibile nei colori borgogna e rosso.", [
    ["Borgogna", "felpa con capuccio borgogna avanti.webp", "felpa con capuccio borgogna.webp"],

    ["Rossa", "felpa con capuccio rossa avanti.webp", "felpa con capuccio rossa dietro.webp"]]),
 
    createProduct("felpa-desert-dust", "Felpa con Cappuccio Desert Dust", 54, "Felpa con cappuccio color Desert Dust.",
    [["Desert Dust", "felpa con capuccio desert dust front.webp", "felpa con capuccio desert dust back.webp", "felpa con capuccio desert dust.webp"]]),
 
    createProduct("felpa-rosa", "Felpa con Cappuccio Rosa", 52, "Felpa con cappuccio color rosa.",
    [["Rosa", "felpa con capuccio rosa avanti.webp", "felpa con capuccio  rosa dietro.webp"]]),
  
    createProduct("felpa-oversize-bianca", "Felpa Oversize Bianca", 55, "Felpa oversize con cappuccio color bianco.",
    [["Bianca", "felpa con capuccio bianca oversize.webp"]]),
  createProduct("felpa-bianca-zip", "Felpa Bianca con Zip", 58, "Felpa bianca con cappuccio e zip frontale.",
    [["Bianca", "felpa con capuccio bianco con zip 1.webp", "felpa con capuccio back bianco.webp"]]),
 
    createProduct("felpa-oversize-nera", "Felpa Oversize Nera", 59, "Felpa oversize nera con cappuccio.", [["Nera", "felpa uomo oversize nera.webp"]]),
 
    createProduct("felpa-oversize-rossa", "Felpa Oversize Rossa", 59, "Felpa oversize rossa con cappuccio.", [["Rossa", "felpa con capuccio rossa oversize.webp"]]),

    createProduct("tshirt-nera", "T-shirt Nera Essential", 25, "T-shirt nera essenziale con un piccolo logo sul petto.", [["Nera", "tshirt nera front.webp"]], "T-shirt"),
  
  createProduct("tshirt-nera-grafica", "T-shirt Kakapo Stone", 29, "T-shirt color pietra con grafica Kakapo.",
    [["Stone", "tshirt kakapo stone fronte.avif", "tshirt kakapo stone retro.avif", "tshirt kakapo stone dettaglio.avif"]], "T-shirt"),
 
    createProduct("tshirt-prugna", "T-shirt Prugna", 25, "T-shirt a manica corta color prugna.", [["Prugna", "tshirt prugna fornt.webp", "tshirt prugna.webp"]], "T-shirt"),
  createProduct("tshirt-popart", "T-shirt Popart Off-White", 29, "T-shirt off-white con grafica Popart.",
    [["Off-white", "Defeua-COLOURS-tshirt-popart-front-offwhite_ec187d2d-f477-4800-a963-5d23da017c19.webp", "Defeua-COLOURS-tshirt-popart-front-back_e0660877-f88b-45ae-8806-83d08817e2a1.webp"]], "T-shirt"),
 
    createProduct("top-corto-nero", "Top Corto Nero", 22, "Top corto nero con viste fronte, retro e dettaglio.",
    [["Nera", "top corto nera.webp", "top corto nera back.webp", "top corto nera d.webp"]], "Top")
];

const findProduct = (id) => products.find((product) => product.id === id);

const state = {
  currentProduct: null,
  currentVariant: 0,
  cart: loadCart()
};

const $ = (selector) => document.querySelector(selector);
const grid = $("#product-grid");
const modal = $("#product-modal");
const cartModal = $("#cart-modal");
const formatCurrency = (amount) => amount.toLocaleString("it-IT", { style: "currency", currency: "EUR" });

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[character]));
}

function imageUrl(filename) {
  return `immagini per progetto gpoi/${encodeURIComponent(filename)}`;
}

function loadCart() {
  try {
    const stored = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    return Array.isArray(stored)
      ? stored.filter((item) => item && findProduct(item.productId) && Number.isInteger(item.qty) && item.qty > 0)
      : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(state.cart));
    return true;
  } catch {
    return false;
  }
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}
function cartTotals() {
  const subtotal = state.cart.reduce((total, item) => {
    const product = findProduct(item.productId);
    return total + (product ? product.price * item.qty : 0);
  }, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  return { subtotal, shipping, total: subtotal + shipping };
}

function renderCart() {
  const cartItems = $("#cart-items");
  const { subtotal, shipping, total } = cartTotals();
  $("#cart-badge").textContent = String(state.cart.reduce((count, item) => count + item.qty, 0));

  if (!state.cart.length) {
    cartItems.innerHTML = "";
    $("#cart-empty").hidden = false;
  } else {
    $("#cart-empty").hidden = true;
    cartItems.innerHTML = state.cart.map((item, index) => {
      const product = findProduct(item.productId);
      if (!product) return "";
      const variant = product.variants.find((entry) => entry.color === item.color);
      const color = variant ? variant.color : item.color;
      return `
        <article class="cart-item">
          <div class="cart-item-info">
            <h3>${escapeHTML(product.name)}</h3>
            <p>${escapeHTML(color || "Colore")} · Taglia ${escapeHTML(item.size || "M")}</p>
            <p>${formatCurrency(product.price)} cad.</p>
          </div>
          <div class="cart-item-controls" aria-label="Quantità">
            <button type="button" data-cart-action="decrease" data-cart-index="${index}" aria-label="Riduci quantità di ${escapeHTML(product.name)}">−</button>
            <span>${item.qty}</span>
            <button type="button" data-cart-action="increase" data-cart-index="${index}" aria-label="Aumenta quantità di ${escapeHTML(product.name)}">+</button>
          </div>
          <strong class="cart-item-total">${formatCurrency(product.price * item.qty)}</strong>
          <button type="button" class="cart-item-remove" data-cart-action="remove" data-cart-index="${index}" aria-label="Rimuovi ${escapeHTML(product.name)}">Rimuovi</button>
        </article>`;
    }).join("");
  }

  $("#cart-subtotal").textContent = formatCurrency(subtotal);
  $("#cart-shipping").textContent = shipping ? formatCurrency(shipping) : (subtotal ? "Gratuita" : formatCurrency(0));
  $("#cart-total").textContent = formatCurrency(total);
  $("#confirm-order").disabled = state.cart.length === 0;
  $("#cart-shipping-note").textContent = subtotal >= FREE_SHIPPING_THRESHOLD
    ? "Hai diritto alla spedizione gratuita."
    : subtotal > 0
      ? `Aggiungi ${formatCurrency(FREE_SHIPPING_THRESHOLD - subtotal)} per la spedizione gratuita.`
      : `Spedizione gratuita per ordini da ${formatCurrency(FREE_SHIPPING_THRESHOLD)}.`;
}
