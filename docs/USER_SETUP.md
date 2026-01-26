# User Setup Guide

## Test User Credentials

### Admin User
- **Email:** `admin@evopack.com`
- **Password:** `Admin123!EvoPack`
- **Role:** Admin
- **Access:** Full access to all leads, vehicles, and team management

### Sales User
- **Email:** `sales@evopack.com`
- **Password:** `Sales123!EvoPack`
- **Role:** Sales
- **Access:** View assigned leads and dashboard

---

## ⚠️ User Creation Policy

**User creation is restricted to Supabase backend only.** The website interface does NOT allow user creation for security reasons. Only authorized development team members with Supabase dashboard access can create new user accounts.

---

## How to Create New Users

### Method 1: Using Supabase Dashboard (Recommended)

1. **Access Supabase Dashboard**
   - Go to your Supabase project dashboard
   - Navigate to Authentication → Users

2. **Create Auth User**
   - Click "Add User"
   - Enter email and password
   - Click "Create User"
   - Note the User ID (UUID)

3. **Create Profile in Database**
   - Go to Table Editor → users
   - Click "Insert" → "Insert row"
   - Fill in:
     - `id`: Custom ID (e.g., "admin-002")
     - `email`: Same email as auth user
     - `full_name`: User's name
     - `role`: "admin" or "sales"
     - `phone`: Phone number
     - `auth_user_id`: The UUID from step 2
   - Click "Save"

---

### Method 2: Using SQL (For Developers)

1. **Create Profile First**
   \`\`\`sql
   INSERT INTO users (id, email, full_name, role, phone)
   VALUES (
     'user-id-here',
     'user@evopack.com',
     'User Name',
     'sales',
     '+27 XX XXX XXXX'
   );
   \`\`\`

2. **Create Auth User**
   - Use the Supabase Admin API or Dashboard
   - The trigger will automatically link them if emails match

3. **Or Link Manually**
   \`\`\`sql
   UPDATE users
   SET auth_user_id = 'auth-uuid-here'
   WHERE email = 'user@evopack.com';
   \`\`\`

---

## Password Requirements

- Minimum 8 characters
- At least 1 uppercase letter
- At least 1 lowercase letter
- At least 1 number
- Special characters recommended

---

## User Roles

### Admin
- Full access to all features
- Can view and manage all leads
- Can manage all vehicles
- Can create and manage users
- Access to complete analytics

### Sales
- Personal dashboard with assigned leads
- View and update own assigned leads
- View vehicles catalog
- Cannot manage other users
- Limited to own performance metrics

---

## Security Notes

1. **Change Default Passwords**: After first login, users should change their password
2. **RLS Policies**: Row Level Security ensures data isolation
3. **Email Verification**: Consider enabling email verification in Supabase Auth settings
4. **Password Reset**: Users can reset passwords via the login page
5. **Session Management**: Sessions expire after inactivity - users must login again

---

## Troubleshooting

### User Can't Login
- Verify email is correct (case-sensitive)
- Check if auth user exists in Supabase Dashboard
- Verify `auth_user_id` is set in users table
- Check RLS policies are enabled

### User Has Wrong Access Level
- Check `role` column in users table
- Should be either "admin" or "sales" (lowercase)
- Update via SQL:
  \`\`\`sql
  UPDATE users SET role = 'admin' WHERE email = 'user@evopack.com';
  \`\`\`

### User Not Seeing Data
- Verify RLS policies are applied
- Check `auth_user_id` matches between auth.users and public.users
- For sales users, verify leads are assigned with `assigned_sales_id`

---

## Quick Setup Commands

Run these in order to set up the test environment:

\`\`\`bash
# 1. Execute the test users script
# This creates the user profiles
scripts/05-create-test-users.sql

# 2. Create auth accounts via Admin Panel
# Login to /auth/login and use the Team Management page
# Or use the Supabase Dashboard Authentication section
\`\`\`

The trigger will automatically link auth accounts to profiles when emails match.
