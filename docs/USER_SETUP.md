# User Setup Guide

## Test User Credentials

⚠️ **SECURITY WARNING**: Test user credentials are no longer hardcoded in this documentation. Credentials are managed exclusively through the Supabase Authentication dashboard and should never be shared in version control or documentation.

### Test Users Setup
Test users will be created via the SQL scripts (scripts/05-create-test-users.sql). Passwords should be set individually in Supabase Auth and changed immediately after first login.

**User Roles:**
- **Admin Role:** Full access to all leads, vehicles, and team management
- **Sales Role:** View assigned leads and dashboard only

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

---

## Security Best Practices

### For Development Team

1. **Never hardcode passwords or credentials** in code, documentation, or configuration files
2. **Use environment variables** for all sensitive data (API keys, database URLs, secrets)
3. **Rotate credentials regularly**, especially after team changes
4. **Use Supabase Vault** for long-term secret storage when available
5. **Enable RLS policies** on all sensitive tables to prevent unauthorized access
6. **Enable MFA** in Supabase Auth for all admin accounts
7. **Review Row Level Security policies** quarterly
8. **Audit authentication logs** regularly in Supabase Dashboard
9. **Disable public access** to storage buckets unless explicitly required
10. **Use HTTPS only** for all API communication

### Environment Variables Required

These must be set in your `.env.local` (local development) and Vercel project settings:
- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL (public)
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Your Supabase anonymous key (public for browser)
- Additional secrets should NOT be exposed to the browser

### Before Handoff

- [ ] Remove all test user credentials from documentation
- [ ] Ensure all hardcoded URLs are environment-based
- [ ] Review and update all RLS policies
- [ ] Rotate all Supabase keys (create new ones, delete old ones)
- [ ] Change all test account passwords
- [ ] Disable test accounts if no longer needed
- [ ] Review audit logs for any suspicious activity
- [ ] Verify CORS settings in Supabase
- [ ] Check that storage buckets have appropriate RLS policies
- [ ] Document all environment variables needed for production deployment
