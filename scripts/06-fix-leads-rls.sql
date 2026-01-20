-- Fix RLS policy for leads table to allow anonymous users to create leads
-- This is necessary for the public viewing request form to work

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Anyone can create leads" ON leads;

-- Allow anonymous and authenticated users to insert leads (public forms)
CREATE POLICY "Anyone can create leads"
  ON leads FOR INSERT
  TO authenticated, anon
  WITH CHECK (true);

-- Verify policies
SELECT schemaname, tablename, policyname, roles, cmd, qual, with_check
FROM pg_policies
WHERE tablename = 'leads'
ORDER BY policyname;
