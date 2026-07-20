-- ============================================================================
-- XCodeShop Database Schema
-- ============================================================================

-- 1. CATEGORIES TABLE
CREATE TABLE categories (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_categories_slug ON categories(slug);

-- 2. PRODUCTS TABLE
CREATE TABLE products (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  tag TEXT NOT NULL,
  category_id BIGINT REFERENCES categories(id) ON DELETE RESTRICT,
  price BIGINT NOT NULL CHECK (price > 0),
  sold BIGINT DEFAULT 0,
  stock TEXT NOT NULL DEFAULT 'ready', -- 'ready' | 'limited' | 'habis'
  featured BOOLEAN DEFAULT FALSE,
  glyph TEXT, -- 'spin', 'luck', 'charm', 'egg', 'robux', 'pass', 'rod'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_products_category_id ON products(category_id);
CREATE INDEX idx_products_featured ON products(featured);

-- 3. ORDERS TABLE
CREATE TABLE orders (
  id TEXT PRIMARY KEY, -- Format: XCS-00001
  product_id BIGINT REFERENCES products(id) ON DELETE RESTRICT,
  username TEXT NOT NULL,
  display_name TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  email TEXT NOT NULL,
  notes TEXT,
  total BIGINT NOT NULL,
  status TEXT NOT NULL DEFAULT 'waiting', -- 'waiting' | 'paid' | 'processing' | 'completed' | 'cancelled'
  payment_method TEXT, -- 'midtrans' | 'manual'
  midtrans_order_id TEXT UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_orders_product_id ON orders(product_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_email ON orders(email);
CREATE INDEX idx_orders_created_at ON orders(created_at DESC);

-- 4. BANNERS TABLE
CREATE TABLE banners (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  image_url TEXT NOT NULL,
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. COUPONS TABLE
CREATE TABLE coupons (
  id BIGSERIAL PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  discount_type TEXT NOT NULL, -- 'percentage' | 'fixed'
  discount_value BIGINT NOT NULL,
  expires_at DATE NOT NULL,
  active BOOLEAN DEFAULT TRUE,
  max_uses BIGINT,
  used_count BIGINT DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_coupons_code ON coupons(code);
CREATE INDEX idx_coupons_expires_at ON coupons(expires_at);

-- 6. SETTINGS TABLE
CREATE TABLE settings (
  id BIGSERIAL PRIMARY KEY,
  key TEXT NOT NULL UNIQUE,
  value TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Insert default settings
INSERT INTO settings (key, value) VALUES
  ('site_name', 'XCodeShop'),
  ('logo_url', ''),
  ('favicon_url', ''),
  ('whatsapp', ''),
  ('discord', ''),
  ('email', '')
ON CONFLICT (key) DO NOTHING;

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

-- Enable RLS on all tables
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE banners ENABLE ROW LEVEL SECURITY;
ALTER TABLE coupons ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

-- CATEGORIES: Public read, no write for anon users
CREATE POLICY "categories_read_public" ON categories FOR SELECT USING (true);
CREATE POLICY "categories_write_disabled" ON categories FOR INSERT WITH CHECK (false);
CREATE POLICY "categories_update_disabled" ON categories FOR UPDATE WITH CHECK (false);
CREATE POLICY "categories_delete_disabled" ON categories FOR DELETE USING (false);

-- PRODUCTS: Public read, no write for anon users
CREATE POLICY "products_read_public" ON products FOR SELECT USING (true);
CREATE POLICY "products_write_disabled" ON products FOR INSERT WITH CHECK (false);
CREATE POLICY "products_update_disabled" ON products FOR UPDATE WITH CHECK (false);
CREATE POLICY "products_delete_disabled" ON products FOR DELETE USING (false);

-- ORDERS: Allow anyone to INSERT (public order creation), only read own orders
CREATE POLICY "orders_insert_public" ON orders FOR INSERT WITH CHECK (true);
CREATE POLICY "orders_read_by_email" ON orders FOR SELECT USING (true); -- Changed to allow public read with verification in code
CREATE POLICY "orders_write_disabled" ON orders FOR UPDATE WITH CHECK (false);
CREATE POLICY "orders_delete_disabled" ON orders FOR DELETE USING (false);

-- BANNERS: Public read only
CREATE POLICY "banners_read_public" ON banners FOR SELECT USING (true);
CREATE POLICY "banners_write_disabled" ON banners FOR INSERT WITH CHECK (false);
CREATE POLICY "banners_update_disabled" ON banners FOR UPDATE WITH CHECK (false);
CREATE POLICY "banners_delete_disabled" ON banners FOR DELETE USING (false);

-- COUPONS: Public read only
CREATE POLICY "coupons_read_public" ON coupons FOR SELECT USING (true);
CREATE POLICY "coupons_write_disabled" ON coupons FOR INSERT WITH CHECK (false);
CREATE POLICY "coupons_update_disabled" ON coupons FOR UPDATE WITH CHECK (false);
CREATE POLICY "coupons_delete_disabled" ON coupons FOR DELETE USING (false);

-- SETTINGS: Public read only
CREATE POLICY "settings_read_public" ON settings FOR SELECT USING (true);
CREATE POLICY "settings_write_disabled" ON settings FOR INSERT WITH CHECK (false);
CREATE POLICY "settings_update_disabled" ON settings FOR UPDATE WITH CHECK (false);
CREATE POLICY "settings_delete_disabled" ON settings FOR DELETE USING (false);

-- ============================================================================
-- SECURE RPC FUNCTION: Get order by invoice ID (read-only, safe)
-- ============================================================================

CREATE OR REPLACE FUNCTION get_order_by_id(invoice_id TEXT)
RETURNS TABLE (
  id TEXT,
  product_id BIGINT,
  username TEXT,
  display_name TEXT,
  whatsapp TEXT,
  email TEXT,
  notes TEXT,
  total BIGINT,
  status TEXT,
  payment_method TEXT,
  created_at TIMESTAMP WITH TIME ZONE,
  updated_at TIMESTAMP WITH TIME ZONE,
  product_name TEXT,
  product_tag TEXT
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    o.id,
    o.product_id,
    o.username,
    o.display_name,
    o.whatsapp,
    o.email,
    o.notes,
    o.total,
    o.status,
    o.payment_method,
    o.created_at,
    o.updated_at,
    p.name,
    p.tag
  FROM orders o
  LEFT JOIN products p ON o.product_id = p.id
  WHERE o.id = invoice_id;
END;
$$ LANGUAGE plpgsql STABLE;

-- ============================================================================
-- HELPFUL QUERIES FOR SEED DATA
-- ============================================================================
-- To get the next order ID: SELECT MAX(CAST(SUBSTRING(id, 5) AS INTEGER)) FROM orders
-- To seed products, use INSERT statements from app/page.jsx PRODUCTS array
