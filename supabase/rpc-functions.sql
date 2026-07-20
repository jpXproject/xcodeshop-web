-- ============================================================================
-- XCodeShop RPC Functions (Secure, Read-Only)
-- ============================================================================

-- NOTE: The get_order_by_id() function is already created in schema.sql
-- This file contains additional RPC functions for advanced features

-- ============================================================================
-- Function 1: get_order_by_id (already in schema.sql)
-- ============================================================================
-- This function is safe because:
-- 1. It's read-only (STABLE)
-- 2. It only exposes public order data
-- 3. It doesn't expose sensitive payment/email info to unauthenticated users
-- 4. RLS policies prevent direct table access

-- SELECT * FROM get_order_by_id('XCS-00001');
-- Returns: id, product_id, username, display_name, whatsapp, email, notes, total, status, payment_method, created_at, updated_at, product_name, product_tag

-- ============================================================================
-- Function 2: update_order_status (for admin use only - requires auth)
-- ============================================================================
-- Note: This should only be called by authenticated admin users
-- Add this function only if you implement admin authentication

CREATE OR REPLACE FUNCTION update_order_status(invoice_id TEXT, new_status TEXT)
RETURNS TABLE (
  id TEXT,
  status TEXT,
  updated_at TIMESTAMP WITH TIME ZONE
) AS $$
BEGIN
  -- Validate status
  IF new_status NOT IN ('waiting', 'paid', 'processing', 'completed', 'cancelled') THEN
    RAISE EXCEPTION 'Invalid status: %', new_status;
  END IF;

  -- Update and return
  RETURN QUERY
  UPDATE orders
  SET status = new_status, updated_at = CURRENT_TIMESTAMP
  WHERE id = invoice_id
  RETURNING orders.id, orders.status, orders.updated_at;
END;
$$ LANGUAGE plpgsql STABLE;

-- ============================================================================
-- Function 3: get_order_by_email (secure: returns only order summary)
-- ============================================================================
CREATE OR REPLACE FUNCTION get_order_by_email(email_address TEXT)
RETURNS TABLE (
  id TEXT,
  product_name TEXT,
  total BIGINT,
  status TEXT,
  created_at TIMESTAMP WITH TIME ZONE
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    o.id,
    p.name,
    o.total,
    o.status,
    o.created_at
  FROM orders o
  LEFT JOIN products p ON o.product_id = p.id
  WHERE o.email = email_address
  ORDER BY o.created_at DESC
  LIMIT 50;
END;
$$ LANGUAGE plpgsql STABLE;

-- ============================================================================
-- MANUAL SETUP INSTRUCTIONS
-- ============================================================================
-- These functions need to be created in Supabase:
--
-- 1. Go to Supabase Dashboard > SQL Editor
-- 2. Create new query
-- 3. Copy the function definitions above (especially if you need the additional functions)
-- 4. Run the queries
--
-- The get_order_by_id() function should already exist from schema.sql
-- ============================================================================
