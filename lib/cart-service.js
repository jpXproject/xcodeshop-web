/**
 * Cart service for managing persistent shopping cart with localStorage
 */

const CART_STORAGE_KEY = "xcodeshop_cart";
const CART_VERSION = 1;

/**
 * Load cart from localStorage
 * @returns {Array} Cart items
 */
export function loadCart() {
  try {
    if (typeof window === "undefined") return [];

    const stored = localStorage.getItem(CART_STORAGE_KEY);
    if (!stored) return [];

    const data = JSON.parse(stored);

    // Validate version and structure
    if (data.version !== CART_VERSION || !Array.isArray(data.items)) {
      return [];
    }

    return data.items;
  } catch (err) {
    console.error("Error loading cart from localStorage:", err);
    return [];
  }
}

/**
 * Save cart to localStorage
 * @param {Array} items - Cart items to save
 */
export function saveCart(items) {
  try {
    if (typeof window === "undefined") return;

    const data = {
      version: CART_VERSION,
      items: items,
      lastUpdated: new Date().toISOString(),
    };

    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(data));
  } catch (err) {
    console.error("Error saving cart to localStorage:", err);
  }
}

/**
 * Clear cart from localStorage
 */
export function clearCart() {
  try {
    if (typeof window === "undefined") return;
    localStorage.removeItem(CART_STORAGE_KEY);
  } catch (err) {
    console.error("Error clearing cart:", err);
  }
}

/**
 * Add item to cart or increase quantity
 * @param {Array} cart - Current cart
 * @param {Object} product - Product to add
 * @returns {Array} Updated cart
 */
export function addToCart(cart, product) {
  const existing = cart.find((i) => i.id === product.id);
  let updated;

  if (existing) {
    updated = cart.map((i) =>
      i.id === product.id ? { ...i, qty: i.qty + 1 } : i
    );
  } else {
    updated = [...cart, { ...product, qty: 1 }];
  }

  saveCart(updated);
  return updated;
}

/**
 * Remove item from cart
 * @param {Array} cart - Current cart
 * @param {Number} productId - Product ID to remove
 * @returns {Array} Updated cart
 */
export function removeFromCart(cart, productId) {
  const updated = cart.filter((i) => i.id !== productId);
  saveCart(updated);
  return updated;
}

/**
 * Update item quantity
 * @param {Array} cart - Current cart
 * @param {Number} productId - Product ID
 * @param {Number} qty - New quantity (0 removes item)
 * @returns {Array} Updated cart
 */
export function updateQty(cart, productId, qty) {
  let updated;

  if (qty <= 0) {
    updated = cart.filter((i) => i.id !== productId);
  } else {
    updated = cart.map((i) =>
      i.id === productId ? { ...i, qty: Math.max(1, qty) } : i
    );
  }

  saveCart(updated);
  return updated;
}

/**
 * Get cart summary
 * @param {Array} cart - Current cart
 * @returns {Object} Summary with count, total, items
 */
export function getCartSummary(cart) {
  const count = cart.reduce((sum, i) => sum + i.qty, 0);
  const total = cart.reduce((sum, i) => sum + i.qty * i.price, 0);

  return { count, total, items: cart };
}

/**
 * Export cart as JSON (for debugging or data export)
 * @param {Array} cart - Current cart
 * @returns {String} JSON string
 */
export function exportCart(cart) {
  return JSON.stringify(cart, null, 2);
}

/**
 * Import cart from JSON
 * @param {String} jsonStr - JSON string
 * @returns {Array} Imported cart items
 */
export function importCart(jsonStr) {
  try {
    const imported = JSON.parse(jsonStr);
    if (!Array.isArray(imported)) throw new Error("Invalid format");
    saveCart(imported);
    return imported;
  } catch (err) {
    console.error("Error importing cart:", err);
    return [];
  }
}
