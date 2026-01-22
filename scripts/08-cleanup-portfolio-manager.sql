-- Drop portfolio_manager_id column since we're using assigned_sales_id
-- This ensures only one source of truth for lead assignment

-- Drop the index first
DROP INDEX IF EXISTS idx_leads_portfolio_manager;

-- Drop the column
ALTER TABLE leads 
DROP COLUMN IF EXISTS portfolio_manager_id;

-- Verify the cleanup
SELECT 
  'Cleanup complete' as status,
  COUNT(*) as total_leads,
  COUNT(assigned_sales_id) as leads_with_assignment
FROM leads;
