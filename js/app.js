const FREE_SHIPPING_THRESHOLD = 50;
const SHIPPING_COST = 4.9;
const CART_KEY = "radice_cart_v1";

/* ---------- Stato ---------- */
const state = {
  category: "all",
  sort: "none",
  query: "",
  cart: loadCart(),
  currentProduct: null
};

/* ---------- Utility ---------- */
const $ = (sel) => document.querySelector(sel);
const fmt = (n) => n.toLocaleString("it-IT", { style: "currency", currency: "EUR" });
const escapeHTML = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((i) => i && i.productId && i.qty > 0) : [];
  } catch {
    return [];
  }
}
function saveCart() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(state.cart));
  } catch {
    /* localStorage non disponibile: il carrello resta in memoria */
  }
}
function getProduct(id) {
  return PRODUCTS.find((p) => p.id === id);
}

let toastTimer;
function toast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
}