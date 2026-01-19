-- Create test users in the users table
-- These users will be linked to Supabase Auth accounts via the trigger

-- Admin User
INSERT INTO users (id, email, full_name, role, phone)
VALUES (
  'admin-001',
  'admin@evopack.com',
  'Admin User',
  'admin',
  '+27 11 123 4567'
) ON CONFLICT (email) DO UPDATE
SET full_name = EXCLUDED.full_name,
    role = EXCLUDED.role,
    phone = EXCLUDED.phone;

-- Sales User
INSERT INTO users (id, email, full_name, role, phone)
VALUES (
  'sales-001',
  'sales@evopack.com',
  'Sales Representative',
  'sales',
  '+27 11 765 4321'
) ON CONFLICT (email) DO UPDATE
SET full_name = EXCLUDED.full_name,
    role = EXCLUDED.role,
    phone = EXCLUDED.phone;

-- Display the created users
SELECT id, email, full_name, role, auth_user_id, created_at
FROM users
WHERE email IN ('admin@evopack.com', 'sales@evopack.com')
ORDER BY role DESC;
