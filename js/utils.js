/**
 * ============================================================
 * utils.js — Utility & Helper Functions
 * ============================================================
 *
 * PURPOSE: Reusable functions used throughout the app.
 * In a real MERN app, similar utilities would exist in a
 * shared 'utils' folder on both frontend and backend.
 * ============================================================
 */

// ── Currency Formatting ───────────────────────────────────────
function formatCurrency(amount, symbol = '₹') {
  return `${symbol}${Number(amount).toLocaleString('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  })}`;
}

// ── Calculate discounted price ────────────────────────────────
function getDiscountedPrice(price, discount) {
  if (!discount || discount <= 0) return price;
  return Math.round(price - (price * discount / 100));
}

// ── Format date ───────────────────────────────────────────────
function formatDate(isoString) {
  if (!isoString) return '—';
  const d = new Date(isoString);
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

function formatDateTime(isoString) {
  if (!isoString) return '—';
  const d = new Date(isoString);
  return d.toLocaleString('en-IN', { 
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
}

function timeAgo(isoString) {
  const now = new Date();
  const then = new Date(isoString);
  const diff = Math.floor((now - then) / 1000);
  if (diff < 60) return 'just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

// ── Debounce (for search inputs) ──────────────────────────────
// Prevents making a "request" on every keystroke — waits for typing to stop
function debounce(fn, delay = 350) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

// ── Stars HTML ─────────────────────────────────────────────────
function starsHTML(rating, max = 5) {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5 ? 1 : 0;
  const empty = max - full - half;
  return `
    <div class="stars">
      ${'<span>★</span>'.repeat(full)}
      ${half ? '<span style="opacity:0.5">★</span>' : ''}
      ${'<span style="color:#e5e7eb">★</span>'.repeat(empty)}
    </div>
  `;
}

// ── Status Badge HTML ─────────────────────────────────────────
const STATUS_COLORS = {
  pending:   'badge-yellow',
  confirmed: 'badge-blue',
  packed:    'badge-purple',
  shipped:   'badge-blue',
  delivered: 'badge-green',
  cancelled: 'badge-red',
  active:    'badge-green',
  blocked:   'badge-red',
  inactive:  'badge-gray',
};

function statusBadge(status) {
  const cls = STATUS_COLORS[status] || 'badge-gray';
  return `<span class="badge ${cls}">${capitalize(status)}</span>`;
}

// ── Capitalize ────────────────────────────────────────────────
function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// ── Truncate text ─────────────────────────────────────────────
function truncate(str, len = 60) {
  if (!str || str.length <= len) return str;
  return str.slice(0, len) + '…';
}

// ── Avatar placeholder (initials) ─────────────────────────────
function avatarInitials(name, size = 40, bgColor = '#059669') {
  const initials = name ? name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) : '?';
  return `<div style="width:${size}px;height:${size}px;background:${bgColor};border-radius:50%;display:flex;align-items:center;justify-content:center;color:white;font-weight:700;font-size:${size * 0.35}px;flex-shrink:0;">${initials}</div>`;
}

// ── Get relative path prefix (for nested pages) ───────────────
function getPathPrefix() {
  const path = window.location.pathname;
  const depth = (path.match(/\//g) || []).length - 1;
  return '../'.repeat(Math.max(0, depth));
}

// ── Convert file to Base64 ────────────────────────────────────
// In a real app, this would be an upload to AWS S3 or Cloudinary
function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = e => resolve(e.target.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// ── Sort products ─────────────────────────────────────────────
function sortProducts(products, sortBy) {
  const sorted = [...products];
  switch (sortBy) {
    case 'newest':      return sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    case 'oldest':      return sorted.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    case 'price-asc':   return sorted.sort((a, b) => getDiscountedPrice(a.price, a.discount) - getDiscountedPrice(b.price, b.discount));
    case 'price-desc':  return sorted.sort((a, b) => getDiscountedPrice(b.price, b.discount) - getDiscountedPrice(a.price, a.discount));
    case 'rating':      return sorted.sort((a, b) => b.rating - a.rating);
    default:            return sorted;
  }
}

// ── Filter products ───────────────────────────────────────────
function filterProducts(products, filters) {
  return products.filter(p => {
    if (filters.category && filters.category !== 'all' && p.category !== filters.category) return false;
    if (filters.vendorId && p.vendorId !== filters.vendorId) return false;
    if (filters.minPrice !== undefined && getDiscountedPrice(p.price, p.discount) < filters.minPrice) return false;
    if (filters.maxPrice !== undefined && getDiscountedPrice(p.price, p.discount) > filters.maxPrice) return false;
    if (filters.minRating && p.rating < filters.minRating) return false;
    if (filters.inStock && p.stock <= 0) return false;
    if (filters.status && p.status !== filters.status) return false;
    return true;
  });
}

// ── Search products ───────────────────────────────────────────
function searchProducts(products, query) {
  if (!query || query.trim() === '') return products;
  const q = query.toLowerCase().trim();
  return products.filter(p => 
    p.title.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    (p.description && p.description.toLowerCase().includes(q)) ||
    (p.tags && p.tags.some(t => t.toLowerCase().includes(q)))
  );
}

// ── Paginate an array ─────────────────────────────────────────
function paginate(array, page = 1, perPage = 12) {
  const total = array.length;
  const totalPages = Math.ceil(total / perPage);
  const start = (page - 1) * perPage;
  const items = array.slice(start, start + perPage);
  return { items, total, totalPages, currentPage: page, perPage };
}

// ── Generate random number in range ──────────────────────────
function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// ── Get vendor name from vendorId ─────────────────────────────
function getVendorName(vendorId) {
  const vendors = DB.getData(DB.COLLECTIONS.VENDORS);
  const users = DB.getData(DB.COLLECTIONS.USERS);
  const vendorProfile = vendors.find(v => v.userId === vendorId);
  if (vendorProfile) return vendorProfile.shopName;
  const user = users.find(u => u.id === vendorId);
  return user ? user.name : 'Unknown Vendor';
}

// ── Get product image (with fallback) ────────────────────────
function getProductImage(product) {
  if (product.images && product.images.length > 0 && product.images[0]) {
    return product.images[0];
  }
  return getPathPrefix() + 'assets/images/placeholder.svg';
}

// ── Order revenue calculator ──────────────────────────────────
function calcOrderTotal(items) {
  return items.reduce((sum, item) => {
    const price = getDiscountedPrice(item.price, item.discount);
    return sum + price * item.qty;
  }, 0);
}

// ── Local recent searches ─────────────────────────────────────
function saveRecentSearch(query) {
  if (!query.trim()) return;
  let recent = JSON.parse(localStorage.getItem('mh_recent_searches') || '[]');
  recent = [query, ...recent.filter(q => q !== query)].slice(0, 8);
  localStorage.setItem('mh_recent_searches', JSON.stringify(recent));
}

function getRecentSearches() {
  return JSON.parse(localStorage.getItem('mh_recent_searches') || '[]');
}

// ── Export ────────────────────────────────────────────────────
window.Utils = {
  formatCurrency,
  getDiscountedPrice,
  formatDate,
  formatDateTime,
  timeAgo,
  debounce,
  starsHTML,
  statusBadge,
  capitalize,
  truncate,
  avatarInitials,
  getPathPrefix,
  fileToBase64,
  sortProducts,
  filterProducts,
  searchProducts,
  paginate,
  randInt,
  getVendorName,
  getProductImage,
  calcOrderTotal,
  saveRecentSearch,
  getRecentSearches
};
