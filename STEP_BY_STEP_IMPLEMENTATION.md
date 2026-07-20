# Step-by-Step Implementation Guide
## Building xcodeshop-web Like Tankenuf.com

---

## ✅ PHASE 1: CURRENT STATUS

What's already working:
- [x] Header with navigation
- [x] Product listing (fetching from Supabase)
- [x] Cart system (basic)
- [x] Order form with validation
- [x] Track order by invoice
- [x] Dark theme design

---

## 🔧 PHASE 2: ENHANCE PRODUCT LISTINGS & INVENTORY

### Step 1: Add Enhanced Product Cards with Badges

**Current File:** `components/ui/ProductCard.jsx`

**Enhancements to Add:**

```jsx
// File: components/ui/ProductCard.jsx

export default function ProductCard({ product, onAddToCart }) {
  // Add these helper functions:
  
  const getStockBadge = () => {
    if (product.stock === "habis") return { label: "Habis", color: COLORS.danger };
    if (product.stock === "limited") return { label: "Terbatas", color: COLORS.secondary };
    return { label: "Ready", color: COLORS.success };
  };
  
  const isBestSeller = product.sold > 500;
  const isPopular = product.featured;
  
  return (
    <div className="relative">
      {/* Badges Section */}
      <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
        {isBestSeller && (
          <Badge variant="danger">🔥 Best Seller</Badge>
        )}
        {isPopular && (
          <Badge variant="primary">⭐ Popular</Badge>
        )}
      </div>
      
      {/* Stock Status Badge - Top Right */}
      <div className="absolute top-2 right-2 z-10">
        <Badge variant={
          product.stock === "habis" ? "danger" :
          product.stock === "limited" ? "secondary" : "success"
        }>
          {getStockBadge().label}
        </Badge>
      </div>
      
      {/* Rest of product card... */}
    </div>
  );
}
```

### Step 2: Add Product Filtering & Sorting

**New File:** `components/ProductFilters.jsx`

```jsx
// File: components/ProductFilters.jsx

export default function ProductFilters({ 
  query, 
  onQueryChange, 
  activeCategory, 
  onCategoryChange,
  sortBy,
  onSortChange,
  categories 
}) {
  const SORT_OPTIONS = [
    { id: "newest", label: "Terbaru" },
    { id: "best-selling", label: "Paling Laku" },
    { id: "price-low", label: "Harga: Rendah ke Tinggi" },
    { id: "price-high", label: "Harga: Tinggi ke Rendah" },
  ];
  
  return (
    <div className="space-y-4 mb-6">
      {/* Search Bar */}
      <SearchBar 
        value={query}
        onChange={onQueryChange}
        placeholder="Cari produk..."
      />
      
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map(cat => (
          <CategoryChip
            key={cat.id}
            label={cat.label}
            active={activeCategory === cat.id}
            onClick={() => onCategoryChange(cat.id)}
          />
        ))}
      </div>
      
      {/* Sort Dropdown */}
      <select 
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        className="text-sm rounded-lg px-3 py-2"
      >
        {SORT_OPTIONS.map(opt => (
          <option key={opt.id} value={opt.id}>{opt.label}</option>
        ))}
      </select>
    </div>
  );
}
```

### Step 3: Add Stock Management Display

**Update:** `lib/tokens.js` - Add stock helpers

```javascript
// File: lib/tokens.js (add these functions)

export function getStockStatus(stock) {
  const statuses = {
    "ready": { label: "Ready Stok", color: COLORS.success, icon: "✅" },
    "limited": { label: "Stok Terbatas", color: COLORS.secondary, icon: "⚠️" },
    "habis": { label: "Habis Stok", color: COLORS.danger, icon: "❌" },
  };
  return statuses[stock] || statuses["ready"];
}

export function formatStockMessage(stock, sold) {
  if (stock === "habis") return "Stok Habis";
  if (stock === "limited") return "Stok Terbatas - Pesan Sekarang!";
  if (sold > 500) return `🔥 Terjual ${sold}+ unit`;
  if (sold > 100) return `⭐ Favorit ${sold}+ pembeli`;
  return `${sold} pembeli puas`;
}
```

### Step 4: Connect Products to Inventory System

**New File:** `lib/inventory-service.js`

```javascript
// File: lib/inventory-service.js

import { supabase } from "./supabase";

/**
 * Get product with inventory info
 */
export async function getProductWithInventory(productId) {
  const { data, error } = await supabase
    .from("products")
    .select("id, name, price, stock, sold, featured")
    .eq("id", productId)
    .single();
  
  if (error) return null;
  
  return {
    ...data,
    inStock: data.stock !== "habis",
    isLowStock: data.stock === "limited",
    isBestSeller: data.sold > 500,
  };
}

/**
 * Check if product available before order
 */
export async function validateProductAvailability(productId) {
  const product = await getProductWithInventory(productId);
  
  if (!product) {
    throw new Error("Produk tidak ditemukan");
  }
  
  if (product.stock === "habis") {
    throw new Error("Produk habis stok");
  }
  
  return product;
}

/**
 * Update sold count after order
 */
export async function incrementProductSold(productId) {
  const { data: product } = await supabase
    .from("products")
    .select("sold")
    .eq("id", productId)
    .single();
  
  if (product) {
    await supabase
      .from("products")
      .update({ sold: product.sold + 1 })
      .eq("id", productId);
  }
}
```

---

## 🛒 PHASE 3: ENHANCE SHOPPING CART

### Step 1: Persistent Cart (localStorage)

**New File:** `lib/cart-service.js`

```javascript
// File: lib/cart-service.js

const CART_STORAGE_KEY = "xcodeshop_cart";

export const cartService = {
  /**
   * Get all cart items
   */
  getCart() {
    try {
      const cart = localStorage.getItem(CART_STORAGE_KEY);
      return cart ? JSON.parse(cart) : [];
    } catch {
      return [];
    }
  },

  /**
   * Add item to cart
   */
  addItem(product, quantity = 1) {
    const cart = this.getCart();
    const existing = cart.find(i => i.id === product.id);

    if (existing) {
      existing.qty += quantity;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        qty: quantity,
        tag: product.tag,
      });
    }

    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    return cart;
  },

  /**
   * Remove item from cart
   */
  removeItem(productId) {
    let cart = this.getCart();
    cart = cart.filter(i => i.id !== productId);
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    return cart;
  },

  /**
   * Update quantity
   */
  updateQuantity(productId, quantity) {
    const cart = this.getCart();
    const item = cart.find(i => i.id === productId);
    if (item) item.qty = quantity;
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    return cart;
  },

  /**
   * Clear cart
   */
  clearCart() {
    localStorage.removeItem(CART_STORAGE_KEY);
    return [];
  },

  /**
   * Get cart total
   */
  getTotal() {
    return this.getCart().reduce((sum, item) => sum + (item.price * item.qty), 0);
  },

  /**
   * Get item count
   */
  getItemCount() {
    return this.getCart().reduce((sum, item) => sum + item.qty, 0);
  },
};
```

### Step 2: Update Cart Drawer with Quantity Controls

**Update:** `components/ui/Drawer.jsx` - Add quantity controls

```jsx
// In the cart drawer section:

{cart.length > 0 ? (
  <div className="flex flex-col gap-3">
    {cart.map((item) => (
      <div key={item.id} className="flex items-center gap-3 rounded-lg p-3" style={{...}}>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium truncate">{item.name}</p>
          <p className="text-xs mt-0.5" style={{color: COLORS.primary}}>
            {rupiah(item.price)} × {item.qty}
          </p>
        </div>
        
        {/* NEW: Quantity Controls */}
        <div className="flex items-center gap-1">
          <button onClick={() => updateQuantity(item.id, item.qty - 1)}>
            <Minus size={14} />
          </button>
          <span className="w-4 text-center text-xs font-medium">{item.qty}</span>
          <button onClick={() => updateQuantity(item.id, item.qty + 1)}>
            <Plus size={14} />
          </button>
        </div>
        
        <button onClick={() => removeFromCart(item.id)}>
          <Trash2 size={15} style={{color: COLORS.danger}} />
        </button>
      </div>
    ))}
  </div>
) : (
  // Empty cart
)}
```

### Step 3: Add "Related Items" Suggestion

**New Component:** `components/RelatedProducts.jsx`

```jsx
// File: components/RelatedProducts.jsx

export default function RelatedProducts({ currentProduct, products }) {
  // Get related products from same category
  const related = products
    .filter(p => 
      p.cat?.includes(currentProduct.category) && 
      p.id !== currentProduct.id
    )
    .slice(0, 4);

  if (related.length === 0) return null;

  return (
    <div className="mt-8">
      <h3 className="text-sm font-semibold mb-4">Produk Serupa</h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {related.map(product => (
          <ProductCard key={product.id} product={product} onAddToCart={...} />
        ))}
      </div>
    </div>
  );
}
```

---

## 📦 PHASE 4: INVENTORY & STOCK TRACKING

### Step 1: Add Stock Status Indicators

**Components to Update:**
- Homepage: Show "Only X left!" for limited stock
- Product Card: Show stock level
- Cart: Warn if item low stock

```jsx
// Example in ProductCard.jsx

{product.stock === "limited" && (
  <div className="text-xs text-amber-500 font-medium mt-2">
    ⚠️ Stok Terbatas - Pesan Sekarang!
  </div>
)}

{product.stock === "habis" && (
  <Button variant="secondary" disabled>
    Habis Stok
  </Button>
)}
```

### Step 2: Add Admin Stock Management Fields

**In database later (Phase 6 - Admin):**
```sql
- Set min stock threshold
- Set reorder level
- Get low stock alerts
- View stock history
```

---

## 💳 PHASE 5: PAYMENT & CHECKOUT FLOW

### Current State:
- ✅ Order form validation
- ✅ Invoice generation
- ✅ Order saved to DB
- ❌ Actual payment processing

### Next Steps (This Week):

#### 5a: Create Payment Service

**New File:** `lib/payment-service.js`

```javascript
// File: lib/payment-service.js

/**
 * Initialize payment with Midtrans
 * (Implementation after Midtrans setup)
 */
export async function initiateMidtransPayment(orderData) {
  // Will implement with Midtrans SDK
  // For now: placeholder
  
  return {
    invoiceId: orderData.invoice,
    total: orderData.total,
    paymentUrl: "/api/payment/create", // Backend endpoint
    expiresIn: 24 * 60 * 60, // 24 hours
  };
}

/**
 * Check payment status
 */
export async function checkPaymentStatus(invoiceId) {
  // Query Supabase for order status
}

/**
 * Process payment callback (webhook)
 */
export async function processPaymentCallback(transactionData) {
  // Update order status based on payment result
}
```

#### 5b: Create Backend Endpoint for Payments

**New File:** `app/api/payment/create/route.js`

```javascript
// File: app/api/payment/create/route.js

export async function POST(request) {
  const body = await request.json();
  
  // TODO: Integrate with Midtrans SDK
  // - Create snap token
  // - Return payment URL
  
  return Response.json({
    snapToken: "...",
    paymentUrl: "...",
  });
}
```

---

## 🎯 IMPLEMENTATION CHECKLIST

### This Week (Days 1-2):
- [ ] Enhance Product Cards with badges
- [ ] Add product sorting & filtering
- [ ] Add inventory helpers
- [ ] Test product listing enhancements

### This Week (Days 3-4):
- [ ] Implement persistent cart with localStorage
- [ ] Add quantity controls in cart drawer
- [ ] Add related products suggestions
- [ ] Test cart functionality

### This Week (Days 5):
- [ ] Fix Supabase RLS policies
- [ ] Run seed script
- [ ] Complete testing
- [ ] Deploy

### Next Week:
- [ ] Midtrans API setup
- [ ] Payment integration
- [ ] Webhook handling
- [ ] Order status automation

---

## 🧪 Testing Checklist

After each phase, test:

### Product Listing:
- [ ] Products load from database
- [ ] Categories filter works
- [ ] Search functionality works
- [ ] Stock badges display correctly
- [ ] Best seller badges show correctly
- [ ] Sorting options work

### Cart:
- [ ] Items persist after page refresh
- [ ] Can update quantity
- [ ] Can remove items
- [ ] Total price calculates correctly
- [ ] Cart count badge updates

### Order Creation:
- [ ] Form validation works
- [ ] Order saves to database
- [ ] Invoice ID generates correctly
- [ ] Can track order after creation

---

## 📝 Notes

- Keep current design - it's already good!
- Focus on functionality first, polish later
- Test on mobile devices (gaming audience is mobile-heavy)
- Keep dark theme (better for gaming audience)
- Responsive design is priority

---

## 🚀 Quick Start (Today)

Run this to get started:

```bash
# 1. Fix Supabase RLS policies
cd d:\WEBSITES\xcodeshop-web

# 2. Run schema fix (if not done)
# Copy this SQL to Supabase Dashboard > SQL Editor:
# (See SUPABASE_QUICK_FIX.md)

# 3. Seed data
node scripts/seed-database.js

# 4. Start development
npm run dev

# 5. Test at http://localhost:3000
```
