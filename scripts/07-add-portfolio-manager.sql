-- Migration: Add assigned_sales_id column to leads table
-- Note: We keep assigned_sales_id for backward compatibility

-- Step 1: Add new column if it doesn't exist
ALTER TABLE leads 
ADD COLUMN IF NOT EXISTS assigned_sales_id UUID REFERENCES users(id) ON DELETE SET NULL;

-- Step 2: Copy data from assigned_sales_id to assigned_sales_id
UPDATE leads 
SET assigned_sales_id = assigned_sales_id 
WHERE assigned_sales_id IS NOT NULL AND assigned_sales_id IS NULL;

-- Step 3: Create index for performance
CREATE INDEX IF NOT EXISTS idx_leads_portfolio_manager 
ON leads(assigned_sales_id);

-- Step 4: Add comment
COMMENT ON COLUMN leads.assigned_sales_id IS 'References the sales user (portfolio manager) assigned to this lead';

-- Display result
SELECT 
  'Migration complete' as status,
  COUNT(*) as total_leads,
  COUNT(assigned_sales_id) as assigned_leads,
  COUNT(assigned_sales_id) as old_assigned_leads
FROM leads;
