# Phase 2 Testing Plan - XCodeShop Enhancement Features

## Test Environment
- Build: `npm run build` ✅ (successful, no errors)
- Dev Server: Ready to run with `npm run dev`
- Database: Supabase with seeded data (5 categories, 12+ products)
- Browser: Chrome/Firefox/Safari (desktop & mobile viewports)

---

## 1. PRODUCT BADGES TEST

### Test 1.1: Best Seller Badge (🔥)
- **Criteria**: Products with 500+ sold show Best Seller badge
- **Expected**: Red/danger colored badge on top-left of card
- **Verify**: 
  - [ ] Badge displays on products with `sold >= 500`
  - [ ] Badge position is correct (top-left)
  - [ ] Badge styling is prominent (red background)

### Test 1.2: Popular Badge (⭐)
- **Criteria**: Products with 100+ sold or featured show Popular badge
- **Expected**: Primary colored badge below Best Seller
- **Verify**:
  - [ ] Badge displays on products with `sold >= 100` OR `featured = true`
  - [ ] Does NOT show if Best Seller badge is already showing
  - [ ] Position is below Best Seller badge

### Test 1.3: Featured Badge (💎)
- **Criteria**: Featured products show Unggulan badge
- **Expected**: Primary colored badge
- **Verify**:
  - [ ] Badge displays on `featured = true` products
  - [ ] Does NOT show if Best Seller badge is already showing

### Test 1.4: Stock Status Badge (Top-Right)
- **Criteria**: All products show stock status on top-right
- **Expected**: Color-coded badge with status text
- **Verify**:
  - [ ] "Tersedia" (green) for `stock = "ready"`
  - [ ] "Terbatas" (orange) for `stock = "limited"`
  - [ ] "Habis" (red) for `stock = "habis"`
  - [ ] Position is top-right of card

### Test 1.5: Stock Warning Message
- **Criteria**: Limited stock products show warning
- **Expected**: Yellow warning text below sold count
- **Verify**:
  - [ ] Shows "⚠️ Stok terbatas - pesan sekarang!" for limited stock
  - [ ] Does NOT show for ready or sold out items

---

## 2. PRODUCT SORTING & FILTERING TEST

### Test 2.1: Search Functionality
- **Criteria**: Search by product name and tag
- **Expected**: Products filtered in real-time
- **Verify**:
  - [ ] Type search query → results update immediately
  - [ ] Case-insensitive search works
  - [ ] Partial name match works
  - [ ] Empty search shows all products
  - [ ] No results show "Produk tidak ditemukan"

### Test 2.2: Category Filter
- **Criteria**: Filter by category chips
- **Expected**: Only products in selected category shown
- **Verify**:
  - [ ] "Semua" shows all products
  - [ ] "Fish It" shows only Fish It category products
  - [ ] "Top Up" shows only Top Up products
  - [ ] "Populer" shows featured/popular products
  - [ ] "Promo" shows promo products
  - [ ] Only one category can be active at a time

### Test 2.3: Sort Options
- **Criteria**: Sort by different criteria
- **Expected**: Products re-ordered correctly
- **Verify**:
  - [ ] "Terbaru" sorts by ID descending (newest first)
  - [ ] "Paling Laku" sorts by sold descending
  - [ ] "Harga: Rendah ke Tinggi" sorts price ascending
  - [ ] "Harga: Tinggi ke Rendah" sorts price descending

### Test 2.4: Combined Filtering
- **Criteria**: Search + Category + Sort together
- **Expected**: All filters work together
- **Verify**:
  - [ ] Search a category
  - [ ] Then sort the results
  - [ ] Then change category
  - [ ] Filters stack correctly without conflicts

---

## 3. PERSISTENT CART TEST

### Test 3.1: Add to Cart
- **Criteria**: Items added to cart persist
- **Expected**: Item appears in cart drawer and localStorage
- **Verify**:
  - [ ] Click "Keranjang" button → item added to cart
  - [ ] Toast notification shows: "{name} ditambahkan ke keranjang"
  - [ ] Cart count in header increases
  - [ ] Open browser DevTools → localStorage shows cart data

### Test 3.2: Cart Persistence Across Page Refresh
- **Criteria**: Cart saved after refresh
- **Expected**: Items still in cart after page reload
- **Verify**:
  - [ ] Add item to cart
  - [ ] Refresh page (F5)
  - [ ] Cart items still present
  - [ ] Cart count still correct

### Test 3.3: Cart Persistence Across Browser Restart
- **Criteria**: Cart saved after closing browser
- **Expected**: Items in cart when browser reopens
- **Verify**:
  - [ ] Add item to cart
  - [ ] Close browser completely
  - [ ] Reopen browser and return to site
  - [ ] Cart items still present

### Test 3.4: Add Duplicate Items
- **Criteria**: Adding same item increases quantity
- **Expected**: Quantity incremented, not duplicate entries
- **Verify**:
  - [ ] Add Product A to cart
  - [ ] Add same Product A again
  - [ ] Cart shows 1 entry with qty 2, not 2 entries with qty 1 each

---

## 4. QUANTITY CONTROLS TEST

### Test 4.1: Quantity Display
- **Criteria**: Cart shows item quantity
- **Expected**: Qty displayed in center between -/+ buttons
- **Verify**:
  - [ ] Add item to cart
  - [ ] Open cart drawer
  - [ ] Qty shown with -/+ buttons on sides

### Test 4.2: Increment Quantity
- **Criteria**: + button increases qty
- **Expected**: Qty increases by 1
- **Verify**:
  - [ ] Cart shows item with qty=2
  - [ ] Click + button
  - [ ] Qty becomes 3
  - [ ] Total price updates

### Test 4.3: Decrement Quantity
- **Criteria**: - button decreases qty
- **Expected**: Qty decreases by 1
- **Verify**:
  - [ ] Cart shows item with qty=3
  - [ ] Click - button
  - [ ] Qty becomes 2
  - [ ] Total price updates

### Test 4.4: Quantity Removal
- **Criteria**: - button below 1 removes item
- **Expected**: Item removed from cart when qty reaches 0
- **Verify**:
  - [ ] Cart shows item with qty=1
  - [ ] Click - button
  - [ ] Item completely removed from cart
  - [ ] Cart count decreases

### Test 4.5: Quantity Persistence
- **Criteria**: Qty changes saved to localStorage
- **Expected**: Qty preserved after refresh
- **Verify**:
  - [ ] Add 3 items, set qty=5
  - [ ] Refresh page
  - [ ] Item still shows qty=5

---

## 5. RELATED PRODUCTS TEST

### Test 5.1: Related Products Display
- **Criteria**: Show related products from same category
- **Expected**: Up to 4 related products below main grid
- **Verify**:
  - [ ] Section visible on homepage
  - [ ] Shows "Produk yang Mungkin Anda Sukai" title
  - [ ] Up to 4 products displayed

### Test 5.2: Category Matching
- **Criteria**: Only products from same category shown
- **Expected**: All related products share category with first featured
- **Verify**:
  - [ ] Inspect first featured product categories
  - [ ] Verify all related products share at least one category

### Test 5.3: Self-Exclusion
- **Criteria**: First product not in related list
- **Expected**: No duplicate of main product
- **Verify**:
  - [ ] Related products section doesn't include first product
  - [ ] All products are different from featured product

### Test 5.4: Add Related Products to Cart
- **Criteria**: Related products can be added to cart
- **Expected**: Same as normal add to cart
- **Verify**:
  - [ ] Click "Keranjang" on related product
  - [ ] Item added to cart
  - [ ] Works same as main grid products

---

## 6. INVENTORY DISPLAY TEST

### Test 6.1: Inventory Bar Visibility
- **Criteria**: Inventory progress bar visible
- **Expected**: Visual bar showing stock level
- **Verify**:
  - [ ] Products with `inventory_quantity` show progress bar
  - [ ] Bar is green when stock is high
  - [ ] Bar is orange when stock is low (< threshold)
  - [ ] Bar is red when stock is 0

### Test 6.2: Stock Quantity Display
- **Criteria**: Show actual stock number
- **Expected**: "Stok: {quantity}" displayed below bar
- **Verify**:
  - [ ] Text shows "Stok: 25" or similar
  - [ ] Number is accurate to product data

### Test 6.3: Low Stock Warning
- **Criteria**: Warning shows when stock below threshold
- **Expected**: "⚠️ Stok terbatas" warning appears
- **Verify**:
  - [ ] Products with qty <= threshold show warning
  - [ ] Warning only appears once (not duplicated)

### Test 6.4: Reorder Alert
- **Criteria**: Alert shows when inventory is 0
- **Expected**: "Reorder" alert in red
- **Verify**:
  - [ ] Products with qty = 0 show red "Reorder" alert
  - [ ] Alert appears with AlertCircle icon

### Test 6.5: Backward Compatibility
- **Criteria**: Products without inventory_quantity still work
- **Expected**: Falls back to stock status display
- **Verify**:
  - [ ] Old products without inventory_quantity field still display
  - [ ] Stock status badge still shows
  - [ ] No console errors

---

## 7. RESPONSIVE DESIGN TEST

### Test 7.1: Mobile (375px)
- **Criteria**: All features work on mobile
- **Verify**:
  - [ ] Product grid shows 2 columns
  - [ ] Badges are readable
  - [ ] Cart drawer opens without issues
  - [ ] Quantity controls are tappable (minimum 44px)

### Test 7.2: Tablet (768px)
- **Criteria**: All features work on tablet
- **Verify**:
  - [ ] Product grid shows 3 columns
  - [ ] Sort dropdown readable
  - [ ] Related products section responsive

### Test 7.3: Desktop (1024px+)
- **Criteria**: All features work on desktop
- **Verify**:
  - [ ] Product grid shows 4 columns
  - [ ] All UI elements properly spaced
  - [ ] No horizontal scrolling

---

## 8. ERROR HANDLING TEST

### Test 8.1: Empty Cart
- **Criteria**: Empty cart handled gracefully
- **Expected**: "Keranjang masih kosong" message
- **Verify**:
  - [ ] Clear cart completely
  - [ ] Open cart drawer
  - [ ] Shows empty state message
  - [ ] Checkout button is disabled

### Test 8.2: No Search Results
- **Criteria**: No results handled gracefully
- **Expected**: "Produk tidak ditemukan" message
- **Verify**:
  - [ ] Search for non-existent product
  - [ ] Shows empty state
  - [ ] "Muat Lebih Banyak" button not shown

### Test 8.3: No Related Products
- **Criteria**: No related products handled gracefully
- **Expected**: "Tidak ada produk terkait" message
- **Verify**:
  - [ ] Related products section shows empty state if no matches

---

## 9. PERFORMANCE TEST

### Test 9.1: Initial Load Time
- **Criteria**: Page loads quickly
- **Expected**: < 2 seconds to interactive
- **Verify**:
  - [ ] Open DevTools → Network tab
  - [ ] Check Time to First Byte (TTFB)
  - [ ] Check Largest Contentful Paint (LCP)

### Test 9.2: Cart Operations
- **Criteria**: Cart operations instant
- **Expected**: No lag on add/remove/quantity changes
- **Verify**:
  - [ ] Add item → immediate response
  - [ ] Change qty → immediate update
  - [ ] Remove item → instant removal

### Test 9.3: Sorting Performance
- **Criteria**: Sort operations instant
- **Expected**: No lag on sort/filter changes
- **Verify**:
  - [ ] Change sort → immediate reorder
  - [ ] Change category → instant filter
  - [ ] Search → real-time update

---

## 10. BROWSER COMPATIBILITY TEST

### Test 10.1: Chrome
- [ ] All features work
- [ ] No console errors

### Test 10.2: Firefox
- [ ] All features work
- [ ] No console errors

### Test 10.3: Safari
- [ ] All features work
- [ ] localStorage works
- [ ] No console errors

### Test 10.4: Edge
- [ ] All features work
- [ ] No console errors

---

## Test Results Summary

| Feature | Status | Notes |
|---------|--------|-------|
| Product Badges | ✅/❌ | |
| Sorting & Filtering | ✅/❌ | |
| Persistent Cart | ✅/❌ | |
| Quantity Controls | ✅/❌ | |
| Related Products | ✅/❌ | |
| Inventory Display | ✅/❌ | |
| Responsive Design | ✅/❌ | |
| Error Handling | ✅/❌ | |
| Performance | ✅/❌ | |
| Browser Compatibility | ✅/❌ | |

---

## Known Limitations / Future Improvements

1. **Inventory Migration**: The `inventory_quantity` field needs to be populated via the migration SQL file
2. **Real-time Sync**: Cart doesn't sync across tabs yet (could use localStorage events)
3. **Analytics**: No tracking for which filters/sorts are used most
4. **Wishlist**: No wishlist/favorites feature yet (planned for Phase 3)
5. **Reviews**: No product reviews/ratings yet (planned for Phase 3)
