# Design Reference: Tankenuf.com Style

## 📱 Website Structure (Based on Tankenuf Pattern)

### Typical Roblox Store Features (Tankenuf-style):

```
HomePage
├── Header (Fixed Navigation)
│   ├── Logo + Store Name
│   ├── Search Bar
│   ├── Categories Filter
│   ├── User Account / Cart Icon
│   └── Contact Info (WhatsApp, Discord)
│
├── Hero Section
│   ├── Featured Products / Banners
│   ├── Promotions / Announcements
│   └── "Sultan Leaderboard" (Top Buyers)
│
├── Products Grid
│   ├── Category Filters (Semua, Fish It, Top Up, etc)
│   ├── Product Cards
│   │   ├── Product Image / Icon
│   │   ├── Product Name
│   │   ├── Price (Rp format)
│   │   ├── Stock Status (Ready/Limited/Out)
│   │   ├── "Sold" count / Rating
│   │   └── Add to Cart Button
│   └── Pagination / Load More
│
├── Footer
│   ├── Links (Terms, Privacy, FAQ)
│   ├── Contact Info
│   └── Social Links

OrderPage
├── Product Selection
├── Customer Form (Username, Email, Phone)
├── Payment Method Selection
├── Order Review
└── Confirmation

TrackOrderPage
├── Search Invoice Number
├── Order Status Timeline
├── Order Details
└── Contact Support

AdminPanel
├── Product Management
├── Order Management
├── Inventory Tracking
├── Analytics / Leaderboard
└── Settings
```

---

## 🎨 Design Elements (Tankenuf Style)

### Color Scheme
- **Primary:** Gold/Yellow (#F4B400) - Premium feel
- **Secondary:** Orange (#FF8C00) - Urgency/Action
- **Background:** Dark (#0D0D0D) - Modern dark theme
- **Text:** White (#FFFFFF) - Good contrast
- **Success:** Green (#22C55E) - Confirmations

### Key Design Patterns
1. **Dark Mode First** - Better for gaming audience
2. **Modern Cards** - Product cards with shadows
3. **Animated Elements** - Hover effects, transitions
4. **Status Badges** - Ready/Limited/Out of Stock
5. **Leaderboard** - "Top Buyers" or "Sultan" section (for engagement)
6. **Real-time Updates** - Product status, counts

---

## 🛠️ Step-by-Step Implementation Guide

### PHASE 1: Header & Navigation ✅ (Already Done)

Your current Header.jsx is good! Now enhance it:

**Improvements to Consider:**
```jsx
// Add these features:
1. Sticky Header (position fixed)
2. Search functionality
3. Category quick links
4. Mobile menu
5. User profile icon (for future auth)
6. Cart counter badge
```

### PHASE 2: Product Listing & Inventory

**Current Status:** ✅ Already connected to Supabase

**What You Need:**

#### 2a. Product Card Component (Already Have)
- [x] Product image/icon
- [x] Product name
- [x] Price in Rupiah
- [x] Stock status (ready/limited/habis)
- [x] Sold count
- [x] Add to cart button

**Enhancements Needed:**
```jsx
// Add to ProductCard.jsx:
1. Stock badge color (Green = ready, Yellow = limited, Red = habis)
2. "Hot Item" badge (most sold)
3. "New" badge (recently added)
4. Discount/Promo badge
5. Rating/Reviews (future)
6. "Add to Compare" button (future)
```

#### 2b. Product Inventory Display
- Product grid with categories
- Filter by category
- Search products
- Sort by: price, popularity, newest

**Database Structure (Already Have):**
```sql
products {
  id, name, tag, category_id, price, sold, stock, featured, glyph
}

categories {
  id, name, slug
}
```

#### 2c. Stock Management
Add to database for admin:
```sql
ALTER TABLE products ADD COLUMN IF NOT EXISTS min_stock INTEGER DEFAULT 5;
ALTER TABLE products ADD COLUMN IF NOT EXISTS reorder_level INTEGER DEFAULT 2;
```

### PHASE 3: Shopping Cart

**Current Status:** ✅ Basic cart implemented in homepage

**Enhancements:**
```jsx
// Drawer component shows:
1. [x] Cart items list
2. [x] Quantity controls
3. [x] Total price calculation
4. [x] Remove item button
5. [ ] Update quantity from drawer
6. [ ] Apply coupon code
7. [ ] Save cart (localStorage or DB)
8. [ ] Suggest related items
```

**Implementation:**
```javascript
// lib/cart-service.js (create new)
- addToCart(product)
- removeFromCart(productId)
- updateQuantity(productId, quantity)
- clearCart()
- getCartTotal()
- applyCoupon(code)
```

### PHASE 4: Checkout & Payment

**Current Status:** ⚙️ Form validation done, payment step is simulated

**What You Need:**

#### 4a. Customer Form (Already Have)
- [x] Username/Email verification
- [x] Display Name
- [x] WhatsApp number
- [x] Email
- [x] Notes field

**Add These:**
- [ ] Verify WhatsApp format
- [ ] Email double-confirmation
- [ ] Terms & Conditions checkbox
- [ ] Save customer for future orders

#### 4b. Payment Methods (Placeholder Structure)
```javascript
PAYMENT_METHODS = [
  {
    id: "qris",
    name: "QRIS",
    icon: <QrCode />,
    fee: 0,
    desc: "GoPay, OVO, Dana, ShopeePay"
  },
  {
    id: "bank_transfer",
    name: "Bank Transfer",
    icon: <Landmark />,
    fee: 4000,
    desc: "Mandiri, BNI, BRI, Permata"
  },
  {
    id: "e_wallet",
    name: "E-Wallet",
    icon: <Wallet />,
    fee: 0,
    desc: "Gopay, OVO, Dana"
  }
]
```

**Next Phase (After Payment):**
- [ ] Integrate with Midtrans
- [ ] Generate payment token
- [ ] Show payment QR/VA
- [ ] Wait for callback
- [ ] Update order status

#### 4c. Order Confirmation
```jsx
// After payment success:
1. Show invoice number (XCS-00001)
2. Display order summary
3. Send confirmation email
4. Provide tracking link
5. Show expected delivery time
6. Suggest similar products
```

### PHASE 5: Order Tracking ✅ (Done)

**Current Status:** ✅ Connected to Supabase via RPC

**Features:**
- [x] Search by invoice ID
- [x] Show order status timeline
- [x] Display order details
- [x] Show contact info

**Enhancements:**
```jsx
// Add:
1. Email notifications on status change
2. SMS notification option (WhatsApp API)
3. Estimated delivery date
4. Download invoice as PDF
5. Chat support button
6. Rate order / Leave review
```

### PHASE 6: Admin Panel (Next Priority)

**Current Status:** Dummy data, waiting for Auth

**What Needs to Be Built:**

#### 6a. Product Management
```
Dashboard > Products
├── List all products
├── Add new product
├── Edit product (name, price, stock, category)
├── Delete product
├── Import/Export CSV
└── Bulk actions
```

#### 6b. Inventory Tracking
```
Dashboard > Inventory
├── Current stock levels
├── Low stock alerts
├── Reorder suggestions
├── Stock history
└── Adjustment log
```

#### 6c. Order Management
```
Dashboard > Orders
├── List all orders
├── Filter by status
├── Update order status
├── Export to CSV
├── Print invoice/receipt
└── Customer communication
```

#### 6d. Analytics / Leaderboard
```
Dashboard > Analytics
├── Sales overview (daily, weekly, monthly)
├── Top products
├── Top customers (Sultan Leaderboard)
├── Revenue chart
├── Customer retention
└── Popular categories
```

---

## 📊 Database Schema Enhancements

### What You Already Have:
```sql
✅ categories
✅ products (with stock status)
✅ orders
✅ banners
✅ coupons
✅ settings
```

### What to Add:

#### 1. Product Images/Gallery
```sql
CREATE TABLE product_images (
  id BIGSERIAL PRIMARY KEY,
  product_id BIGINT REFERENCES products(id),
  image_url TEXT,
  display_order INTEGER,
  created_at TIMESTAMP
);
```

#### 2. Inventory History
```sql
CREATE TABLE inventory_logs (
  id BIGSERIAL PRIMARY KEY,
  product_id BIGINT REFERENCES products(id),
  quantity_before BIGINT,
  quantity_after BIGINT,
  change_reason TEXT, -- 'sale', 'restock', 'adjustment'
  changed_by TEXT,
  created_at TIMESTAMP
);
```

#### 3. Order Items Detail
```sql
CREATE TABLE order_items (
  id BIGSERIAL PRIMARY KEY,
  order_id TEXT REFERENCES orders(id),
  product_id BIGINT REFERENCES products(id),
  quantity BIGINT,
  price_at_time BIGINT,
  created_at TIMESTAMP
);
```

#### 4. Customer Profiles
```sql
CREATE TABLE customers (
  id BIGSERIAL PRIMARY KEY,
  email TEXT UNIQUE,
  username TEXT,
  phone TEXT,
  total_spent BIGINT,
  order_count INTEGER,
  is_vip BOOLEAN,
  created_at TIMESTAMP,
  last_order_at TIMESTAMP
);
```

---

## 🎯 Recommended Implementation Order

### Week 1 (This Week - Foundation)
- [x] Phase 1: Header & Navigation
- [x] Phase 2: Product Listing & Inventory
- [x] Phase 3: Shopping Cart (Basic)
- [x] Phase 4: Checkout Form

### Week 2 (Next Week - Payment)
- [ ] Phase 4b: Payment Methods Integration
- [ ] Phase 4c: Midtrans Integration
- [ ] Phase 5: Order Tracking Enhancement

### Week 3 (Week After - Admin)
- [ ] Phase 6: Admin Authentication
- [ ] Phase 6a-d: Admin Dashboard Features

### Week 4+ (Future)
- [ ] Analytics & Leaderboard
- [ ] Email/SMS Notifications
- [ ] Customer Profiles & History
- [ ] Reviews & Ratings

---

## 🚀 Next Immediate Steps

1. **Fix Supabase RLS Policies** (If not done)
   ```bash
   # Run the fix
   node scripts/seed-database.js
   ```

2. **Test Current Features**
   - Homepage: Products load ✅
   - Order: Can create order ✅
   - Track: Can find order ✅

3. **Enhance Product Cards** (Next 2-3 hours)
   - Add stock badges
   - Add discount/promo badges
   - Add animation effects

4. **Improve Shopping Cart** (Next 2-3 hours)
   - Persistent cart (localStorage)
   - Update quantity from drawer
   - Suggest related items

5. **Payment Integration** (This week)
   - Set up Midtrans account
   - Generate API keys
   - Implement payment flow

---

## 💡 Design Tips from Tankenuf

1. **Leaderboard Feature** - Creates social engagement
   - "Top Buyers" section showing most active customers
   - Updates daily/weekly
   - Builds community

2. **Limited Stock Indicator** - Creates urgency
   - Show "Only 3 left!" for low stock items
   - Highlight "Out of Stock" clearly
   - Quick restock notifications

3. **Promo Banners** - Drive conversions
   - Rotating banners on homepage
   - Flash sale notifications
   - "Trending Today" section

4. **Mobile First** - Gaming audience is mobile heavy
   - Responsive design ✅ (Already have)
   - Touch-friendly buttons
   - Fast loading

5. **Dark Theme** - Better for gaming audience
   - Reduces eye strain
   - Modern appearance ✅ (Already have)
   - Better for gaming content

---

## 📝 Notes

- Your current architecture is solid!
- Next phase should focus on payment integration
- Admin panel can wait until you have auth ready
- Consider starting with Midtrans for payments (popular in Indonesia, easy integration)
