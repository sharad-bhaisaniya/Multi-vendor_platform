/**
 * ============================================================
 * db.js — LocalStorage Database Engine
 * ============================================================
 *
 * PURPOSE: Acts as the "database layer" for our marketplace.
 * In a real app (Node.js + MongoDB), these functions would
 * make HTTP requests to an API. Here, they read/write JSON
 * data in the browser's LocalStorage.
 *
 * HOW IT MAPS TO A REAL DB:
 *   getData(collection)         → db.collection.find()
 *   addItem(collection, item)   → db.collection.insertOne()
 *   updateItem(col, id, data)   → db.collection.updateOne()
 *   deleteItem(col, id)         → db.collection.deleteOne()
 *   findById(col, id)           → db.collection.findById()
 *
 * COLLECTIONS (think of each as a MongoDB collection / SQL table):
 *   users, products, orders, cart, categories,
 *   notifications, settings, vendors
 * ============================================================
 */

// ── Collection names ─────────────────────────────────────────
const COLLECTIONS = {
  USERS         : 'mh_users',
  PRODUCTS      : 'mh_products',
  ORDERS        : 'mh_orders',
  CART          : 'mh_cart',
  CATEGORIES    : 'mh_categories',
  NOTIFICATIONS : 'mh_notifications',
  SETTINGS      : 'mh_settings',
  VENDORS       : 'mh_vendors',
  WISHLIST      : 'mh_wishlist',
};

// ── Generate a unique ID (like MongoDB ObjectId) ─────────────
function generateId() {
  // Creates a random hex string — simulates a DB auto-increment or UUID
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
}

// ── Read all documents in a collection ───────────────────────
function getData(collection) {
  try {
    const raw = localStorage.getItem(collection);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error(`[DB] Failed to parse collection: ${collection}`, e);
    return [];
  }
}

// ── Save (overwrite) an entire collection ────────────────────
function saveData(collection, data) {
  try {
    localStorage.setItem(collection, JSON.stringify(data));
    return true;
  } catch (e) {
    console.error(`[DB] Failed to save collection: ${collection}`, e);
    return false;
  }
}

// ── Add a new document to a collection ───────────────────────
function addItem(collection, item) {
  const data = getData(collection);
  const newItem = {
    id: generateId(),
    createdAt: new Date().toISOString(),
    ...item
  };
  data.push(newItem);
  saveData(collection, data);
  return newItem; // Return the saved item (with its new ID)
}

// ── Update a document by ID ───────────────────────────────────
function updateItem(collection, id, updates) {
  const data = getData(collection);
  const index = data.findIndex(item => item.id === id);
  if (index === -1) return null;
  data[index] = { ...data[index], ...updates, updatedAt: new Date().toISOString() };
  saveData(collection, data);
  return data[index];
}

// ── Delete a document by ID ───────────────────────────────────
function deleteItem(collection, id) {
  const data = getData(collection);
  const filtered = data.filter(item => item.id !== id);
  saveData(collection, filtered);
  return filtered.length < data.length; // true if something was deleted
}

// ── Find a single document by ID ─────────────────────────────
function findById(collection, id) {
  const data = getData(collection);
  return data.find(item => item.id === id) || null;
}

// ── Find documents matching a filter object ───────────────────
// Usage: findWhere('products', { category: 'Electronics', status: 'active' })
function findWhere(collection, filters) {
  const data = getData(collection);
  return data.filter(item => {
    return Object.keys(filters).every(key => item[key] === filters[key]);
  });
}

// ── Read/write a single settings object (not an array) ───────
function getSettings() {
  try {
    const raw = localStorage.getItem(COLLECTIONS.SETTINGS);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

function saveSettings(settings) {
  const current = getSettings();
  localStorage.setItem(COLLECTIONS.SETTINGS, JSON.stringify({ ...current, ...settings }));
}

// ── Initialize all collections if they don't exist ───────────
// This runs ONCE on first visit — like running DB migrations
function initDB() {
  Object.values(COLLECTIONS).forEach(col => {
    if (col === COLLECTIONS.SETTINGS) {
      if (!localStorage.getItem(col)) {
        saveSettings({
          siteName: 'MarketHub',
          tagline: 'Your Premium Multi-Vendor Marketplace',
          currency: 'INR',
          currencySymbol: '₹',
          darkMode: false,
          initialized: false // Will flip to true after seeding
        });
      }
    } else {
      if (!localStorage.getItem(col)) {
        saveData(col, []); // Initialize empty array
      }
    }
  });
}

// ── Cart-specific helpers (cart is per-user) ──────────────────

// Get the current user's cart items
function getCart(userId) {
  const allCarts = getData(COLLECTIONS.CART);
  const userCart = allCarts.find(c => c.userId === userId);
  return userCart ? userCart.items : [];
}

// Save the current user's cart items
function saveCart(userId, items) {
  const allCarts = getData(COLLECTIONS.CART);
  const index = allCarts.findIndex(c => c.userId === userId);
  if (index === -1) {
    allCarts.push({ userId, items, updatedAt: new Date().toISOString() });
  } else {
    allCarts[index] = { userId, items, updatedAt: new Date().toISOString() };
  }
  saveData(COLLECTIONS.CART, allCarts);
}

// Get wishlist for a user
function getWishlist(userId) {
  const allWishlists = getData(COLLECTIONS.WISHLIST);
  const userWishlist = allWishlists.find(w => w.userId === userId);
  return userWishlist ? userWishlist.productIds : [];
}

// Toggle wishlist item
function toggleWishlist(userId, productId) {
  const allWishlists = getData(COLLECTIONS.WISHLIST);
  const index = allWishlists.findIndex(w => w.userId === userId);
  if (index === -1) {
    allWishlists.push({ userId, productIds: [productId] });
    saveData(COLLECTIONS.WISHLIST, allWishlists);
    return true; // Added
  }
  const productIds = allWishlists[index].productIds;
  const pIndex = productIds.indexOf(productId);
  if (pIndex === -1) {
    productIds.push(productId);
    allWishlists[index].productIds = productIds;
    saveData(COLLECTIONS.WISHLIST, allWishlists);
    return true; // Added
  } else {
    allWishlists[index].productIds = productIds.filter(id => id !== productId);
    saveData(COLLECTIONS.WISHLIST, allWishlists);
    return false; // Removed
  }
}

// ── Notification helpers ──────────────────────────────────────
function addNotification(userId, message, type = 'info') {
  return addItem(COLLECTIONS.NOTIFICATIONS, {
    userId,
    message,
    type, // 'order', 'product', 'info', 'warning'
    read: false
  });
}

function getUnreadCount(userId) {
  const notifications = getData(COLLECTIONS.NOTIFICATIONS);
  return notifications.filter(n => n.userId === userId && !n.read).length;
}

function markAllRead(userId) {
  const notifications = getData(COLLECTIONS.NOTIFICATIONS);
  const updated = notifications.map(n => 
    n.userId === userId ? { ...n, read: true } : n
  );
  saveData(COLLECTIONS.NOTIFICATIONS, updated);
}

// Export everything to window (since we're not using ES modules with bundler)
window.DB = {
  COLLECTIONS,
  generateId,
  getData,
  saveData,
  addItem,
  updateItem,
  deleteItem,
  findById,
  findWhere,
  getSettings,
  saveSettings,
  initDB,
  getCart,
  saveCart,
  getWishlist,
  toggleWishlist,
  addNotification,
  getUnreadCount,
  markAllRead
};
