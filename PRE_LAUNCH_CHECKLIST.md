# XCodeShop - Pre-Launch Checklist

## ✅ Development Complete

### Code Status
- [x] Homepage dengan Supabase integration
- [x] Order Page dengan order creation
- [x] Track Page dengan order lookup (RPC)
- [x] Admin Panel tetap dummy (siap untuk sambungan nanti)
- [x] All pages build successfully
- [x] Error handling & toast notifications
- [x] Environment variables configured

---

## 📋 Supabase Setup (TO-DO)

### Step 1: Execute Database Schema
1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Select your project: `xcodeshop-web`
3. Go to **SQL Editor** (left sidebar)
4. Click **New Query**
5. Copy entire SQL from: `supabase/schema.sql`
6. Click **Run**
7. ✅ Verify all tables created (go to Table Editor)

**Estimated Time:** 2-3 minutes

### Step 2: Seed Data
Open terminal dan run:
```bash
node scripts/seed-database.js
```

This akan:
- Insert 5 categories
- Insert 12 products
- Verify data success

**Estimated Time:** 1 minute

### Step 3: Verify in Dashboard
1. Go to Supabase Table Editor
2. Check tables:
   - [ ] `categories` - 5 rows
   - [ ] `products` - 12 rows
   - [ ] `orders` - 0 rows (akan auto-populate saat user order)
   - [ ] `banners`, `coupons`, `settings` - empty

**Estimated Time:** 1 minute

---

## 🧪 Testing (TO-DO)

### Local Testing
1. Start dev server:
   ```bash
   npm run dev
   ```
   
2. Test Homepage `/`
   - [ ] Products load from database
   - [ ] Categories filter working
   - [ ] Search functionality works
   - [ ] Add to cart works
   - [ ] No console errors

3. Test Order Page `/order`
   - [ ] Featured product loads
   - [ ] Form validation works
   - [ ] Order saves to database
   - [ ] Invoice ID generates correctly
   - [ ] Toast notifications appear

4. Test Track Page `/track`
   - [ ] Can search by invoice ID
   - [ ] Shows correct order status
   - [ ] Shows timeline correctly
   - [ ] Error handling for invalid invoice

5. Admin Pages `/admin/*`
   - [ ] Pages load (with dummy data)
   - [ ] No integration errors

### Database Testing
1. Create a test order:
   - Fill order form completely
   - Submit order
   - Check Supabase > Table Editor > orders table
   - [ ] New row appears with correct data

2. Test Track Order:
   - Get invoice ID from orders table
   - Go to track page
   - Search for that invoice
   - [ ] Order details appear correctly

---

## 🚀 Deployment Checklist

### Before Push to Production
- [ ] All tests passed
- [ ] `.env.local` exists dengan Supabase credentials
- [ ] `.env.local` di `.gitignore` ✅ (sudah)
- [ ] No console errors atau warnings
- [ ] Build success: `npm run build`

### Production Setup
1. Set environment variables di hosting:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://apcsifmssvufitqmkeni.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...
   ```

2. Deploy:
   - [ ] Push to main/production branch
   - [ ] CI/CD deploy
   - [ ] Test production URL

3. Post-Deployment
   - [ ] Verify homepage loads products
   - [ ] Create test order
   - [ ] Track test order
   - [ ] Monitor for errors

---

## 📊 Current Data Status

### Hardcoded Data (Still Active)
- Admin Pages: Dummy data (intentional, pending admin auth)
- Category names: Some still in components, but database is source of truth for homepage

### Dynamic Data (Database)
- ✅ Products: Fetched from database
- ✅ Categories: Fetched from database (filter logic)
- ✅ Orders: Saved to database (Track page queries from DB)

---

## 🔄 Remaining Work (Not Critical for MVP)

### Admin Panel Integration
- Pending: Admin authentication setup
- Then: Connect admin pages to database
- Timeline: After this phase

### Payment Integration (Midtrans)
- Currently: Simulated payment (Step 3 on order page)
- Next Phase: Real Midtrans integration
- Webhook handling for payment status

### Notifications
- Currently: Toast in-app only
- Future: Email notifications (invoice, status updates)
- Future: SMS notifications

### Advanced Features
- Order notes to customer
- Refund management
- Coupon/discount system
- Customer dashboard

---

## ⚠️ Important Notes

### API Key Security
- ✅ Using "anon key" only (safe for frontend)
- ✅ RLS policies protect data
- ✅ `.env.local` is gitignored
- Production: Set env vars in hosting platform

### Database Backups
- Supabase automatically backs up
- No manual action needed
- Can restore from dashboard if needed

### Rate Limiting
- Supabase has built-in rate limiting
- For production, might need adjustment based on traffic

---

## 📞 Quick Reference

### Environment Variables
```
NEXT_PUBLIC_SUPABASE_URL=https://apcsifmssvufitqmkeni.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Key Files
- Schema: `supabase/schema.sql`
- Seed Script: `scripts/seed-database.js`
- Supabase Client: `lib/supabase.js`
- Order Service: `lib/order-service.js`

### Database Functions
- `get_order_by_id(invoice_id)` - Fetch order by invoice
- `get_order_by_email(email)` - Fetch orders by email (future use)

### Useful Commands
```bash
# Development
npm run dev

# Build for production
npm run build

# Seed database
node scripts/seed-database.js

# Lint code
npm run lint
```

---

## ✅ Sign-Off

All development tasks completed as of today.

**Status:** Ready for Supabase setup & testing

**Next Action:** Execute schema.sql in Supabase dashboard

**Estimated Time to Production:** 1-2 hours (setup + testing + deploy)

---

*Last Updated: Today*
*All 7 integration tasks: COMPLETED ✅*
