-- ============================================================================
-- Migration: Fix settings table - Add missing columns
-- Date: 2026-07-21
-- Purpose: Fix missing columns in settings table
-- ============================================================================

-- Check current state
SELECT column_name, data_type
FROM information_schema.columns
WHERE table_name = 'settings';

-- Add missing columns if they don't exist
ALTER TABLE settings ADD COLUMN IF NOT EXISTS site_name TEXT DEFAULT 'XCodeShop';
ALTER TABLE settings ADD COLUMN IF NOT EXISTS logo_url TEXT;
ALTER TABLE settings ADD COLUMN IF NOT EXISTS favicon_url TEXT;
ALTER TABLE settings ADD COLUMN IF NOT EXISTS header_image_url TEXT;
ALTER TABLE settings ADD COLUMN IF NOT EXISTS whatsapp TEXT;
ALTER TABLE settings ADD COLUMN IF NOT EXISTS discord TEXT;
ALTER TABLE settings ADD COLUMN IF NOT EXISTS email TEXT;
ALTER TABLE settings ADD COLUMN IF NOT EXISTS instagram TEXT;
ALTER TABLE settings ADD COLUMN IF NOT EXISTS tiktok TEXT;
ALTER TABLE settings ADD COLUMN IF NOT EXISTS youtube TEXT;
ALTER TABLE settings ADD COLUMN IF NOT EXISTS facebook TEXT;
ALTER TABLE settings ADD COLUMN IF NOT EXISTS telegram TEXT;
ALTER TABLE settings ADD COLUMN IF NOT EXISTS footer_text TEXT;
ALTER TABLE settings ADD COLUMN IF NOT EXISTS active_payments TEXT[] DEFAULT ARRAY['qris', 'gopay', 'dana'];
ALTER TABLE settings ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ DEFAULT NOW();
ALTER TABLE settings ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT NOW();

-- Insert default settings if no rows exist
INSERT INTO settings (site_name, footer_text, active_payments)
SELECT 'XCodeShop', 'Toko item dan top up Roblox Fish It yang aman dan cepat untuk pemain di Indonesia.', ARRAY['qris', 'gopay', 'dana']
WHERE NOT EXISTS (SELECT 1 FROM settings LIMIT 1);

-- Verify columns again
SELECT column_name, data_type, column_default
FROM information_schema.columns
WHERE table_name = 'settings'
ORDER BY ordinal_position;
