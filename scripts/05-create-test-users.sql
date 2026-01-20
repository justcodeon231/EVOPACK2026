-- Create test users in the users table
-- These users will be linked to Supabase Auth accounts via the trigger

-- Admin User
INSERT INTO users (id, email, full_name, role)
VALUES (
  'a1111111-1111-1111-1111-111111111111'::uuid,
  'admin@evopack.com',
  'Admin User',
  'admin'
) ON CONFLICT (email) DO UPDATE
SET full_name = EXCLUDED.full_name,
    role = EXCLUDED.role;

-- Sales User
INSERT INTO users (id, email, full_name, role)
VALUES (
  'b2222222-2222-2222-2222-222222222222'::uuid,
  'sales@evopack.com',
  'Sales Representative',
  'sales'
) ON CONFLICT (email) DO UPDATE
SET full_name = EXCLUDED.full_name,
    role = EXCLUDED.role;

-- Display the created users
SELECT id, email, full_name, role, auth_user_id, created_at
FROM users
WHERE email IN ('admin@evopack.com', 'sales@evopack.com')
ORDER BY role DESC;
