-- ============================================================================
-- Migration: Add Inventory Management to Products
-- ============================================================================

-- Add inventory_quantity column to products table
ALTER TABLE products ADD COLUMN inventory_quantity BIGINT DEFAULT 0;
ALTER TABLE products ADD COLUMN reorder_threshold BIGINT DEFAULT 10;
ALTER TABLE products ADD COLUMN reorder_status TEXT DEFAULT 'in_stock'; -- 'in_stock' | 'low_stock' | 'reorder_needed'

-- Create index for reorder status
CREATE INDEX idx_products_reorder_status ON products(reorder_status);

-- Add comment for documentation
COMMENT ON COLUMN products.inventory_quantity IS 'Current stock quantity available';
COMMENT ON COLUMN products.reorder_threshold IS 'Quantity threshold below which reorder is needed';
COMMENT ON COLUMN products.reorder_status IS 'Current reorder status: in_stock, low_stock, or reorder_needed';
