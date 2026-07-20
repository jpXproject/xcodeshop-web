/**
 * Product utility functions for sorting and filtering
 */

/**
 * Sort products based on selected criteria
 * @param {Array} products - Array of products
 * @param {String} sortBy - Sort criteria: 'newest', 'best-selling', 'price-low', 'price-high'
 * @returns {Array} Sorted products
 */
export function sortProducts(products, sortBy) {
  const sorted = [...products]; // Create copy to avoid mutation

  switch (sortBy) {
    case "best-selling":
      return sorted.sort((a, b) => b.sold - a.sold);

    case "price-low":
      return sorted.sort((a, b) => a.price - b.price);

    case "price-high":
      return sorted.sort((a, b) => b.price - a.price);

    case "newest":
    default:
      // Assuming newer products have higher IDs
      return sorted.sort((a, b) => b.id - a.id);
  }
}

/**
 * Filter products based on category
 * @param {Array} products - Array of products
 * @param {String} category - Category ID ('semua' for all)
 * @returns {Array} Filtered products
 */
export function filterByCategory(products, category) {
  if (category === "semua") return products;
  return products.filter((p) =>
    p.cat && Array.isArray(p.cat) ? p.cat.includes(category) : false
  );
}

/**
 * Filter products based on search query
 * @param {Array} products - Array of products
 * @param {String} query - Search query
 * @returns {Array} Filtered products
 */
export function filterBySearch(products, query) {
  if (!query.trim()) return products;
  const lowerQuery = query.toLowerCase();
  return products.filter((p) =>
    p.name.toLowerCase().includes(lowerQuery) ||
    p.tag.toLowerCase().includes(lowerQuery)
  );
}

/**
 * Combine category and search filters
 * @param {Array} products - Array of products
 * @param {String} category - Category ID
 * @param {String} query - Search query
 * @returns {Array} Filtered products
 */
export function filterProducts(products, category, query) {
  let filtered = filterByCategory(products, category);
  filtered = filterBySearch(filtered, query);
  return filtered;
}

/**
 * Get product statistics (for badges, etc)
 * @param {Array} products - Array of products
 * @returns {Object} Statistics
 */
export function getProductStats(products) {
  if (!products.length) return { avgPrice: 0, maxPrice: 0, minPrice: 0 };

  const prices = products.map((p) => p.price);
  const avgPrice = Math.round(prices.reduce((a, b) => a + b, 0) / prices.length);
  const maxPrice = Math.max(...prices);
  const minPrice = Math.min(...prices);

  return { avgPrice, maxPrice, minPrice };
}

/**
 * Check if product is best seller
 * @param {Object} product - Product object
 * @returns {Boolean}
 */
export function isBestSeller(product) {
  return product.sold >= 500;
}

/**
 * Check if product is popular
 * @param {Object} product - Product object
 * @returns {Boolean}
 */
export function isPopular(product) {
  return product.featured || product.sold >= 100;
}

/**
 * Get related products (same category)
 * @param {Array} products - All products
 * @param {Object} currentProduct - Current product
 * @param {Number} limit - Max number of related products
 * @returns {Array} Related products
 */
export function getRelatedProducts(products, currentProduct, limit = 4) {
  if (!currentProduct.cat || !Array.isArray(currentProduct.cat)) {
    return [];
  }

  const related = products.filter(
    (p) =>
      p.id !== currentProduct.id &&
      p.cat &&
      Array.isArray(p.cat) &&
      p.cat.some((cat) => currentProduct.cat.includes(cat))
  );

  return related.slice(0, limit);
}
