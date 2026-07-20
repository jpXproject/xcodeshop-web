-- ============================================================================
-- Phase 2.5 Migration: Add Image Fields & Real Products Support
-- ============================================================================

-- 1. ADD IMAGE FIELDS TO PRODUCTS TABLE
ALTER TABLE products ADD COLUMN image_url TEXT;
ALTER TABLE products ADD COLUMN image_alt TEXT;
ALTER TABLE products ADD COLUMN image_description TEXT;

-- 2. UPDATE CATEGORIES - Ensure Robux exists
INSERT INTO categories (name, slug) 
VALUES ('Robux', 'robux') 
ON CONFLICT (slug) DO NOTHING;

-- 3. CREATE PRODUCT VARIANTS TABLE (for tracking Fish It variants)
CREATE TABLE IF NOT EXISTS product_variants (
  id BIGSERIAL PRIMARY KEY,
  product_id BIGINT REFERENCES products(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  price_modifier BIGINT DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_product_variants_product_id ON product_variants(product_id);

-- 4. CREATE PRODUCT ATTRIBUTES TABLE (for boost power, rarity, etc)
CREATE TABLE IF NOT EXISTS product_attributes (
  id BIGSERIAL PRIMARY KEY,
  product_id BIGINT REFERENCES products(id) ON DELETE CASCADE,
  attribute_name TEXT NOT NULL,
  attribute_value TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_product_attributes_product_id ON product_attributes(product_id);

-- 5. ADD COLUMNS FOR RARITY & RATING
ALTER TABLE products ADD COLUMN IF NOT EXISTS rarity TEXT DEFAULT 'common'; -- common, rare, epic, legendary
ALTER TABLE products ADD COLUMN IF NOT EXISTS rating DECIMAL(3,1) DEFAULT 0;
ALTER TABLE products ADD COLUMN IF NOT EXISTS review_count INT DEFAULT 0;

-- 6. CREATE INDEX FOR BETTER QUERY PERFORMANCE
CREATE INDEX IF NOT EXISTS idx_products_rarity ON products(rarity);
CREATE INDEX IF NOT EXISTS idx_products_rating ON products(rating DESC);
CREATE INDEX IF NOT EXISTS idx_products_image_url ON products(image_url);

-- 7. ADD COMMENTS FOR DOCUMENTATION
COMMENT ON COLUMN products.image_url IS 'Path to product image (relative: /products/filename.png)';
COMMENT ON COLUMN products.image_alt IS 'Alt text for image (accessibility)';
COMMENT ON COLUMN products.image_description IS 'Detailed description for SEO & display';
COMMENT ON COLUMN products.rarity IS 'Product rarity: common, rare, epic, legendary, limited';
COMMENT ON COLUMN products.rating IS 'Average rating from 0-5';
COMMENT ON COLUMN products.review_count IS 'Number of reviews/ratings';

-- 8. ENABLE ROW LEVEL SECURITY FOR NEW TABLES
ALTER TABLE product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_attributes ENABLE ROW LEVEL SECURITY;

-- 9. CREATE POLICIES FOR NEW TABLES
CREATE POLICY "product_variants_select" ON product_variants FOR SELECT USING (true);
CREATE POLICY "product_variants_insert" ON product_variants FOR INSERT WITH CHECK (true);

CREATE POLICY "product_attributes_select" ON product_attributes FOR SELECT USING (true);
CREATE POLICY "product_attributes_insert" ON product_attributes FOR INSERT WITH CHECK (true);

-- 10. VERIFY CATEGORIES
-- SELECT * FROM categories; -- Check Robux category is added
