/**
 * API endpoint for updating users via Supabase Admin API
 * Uses service role key server-side to update auth users
 */

export default async function handler(req, res) {
  // Only allow PUT/PATCH requests
  if (req.method !== 'PUT' && req.method !== 'PATCH') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Check for service role key
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;

  if (!serviceRoleKey || !supabaseUrl) {
    console.error('Missing SUPABASE_SERVICE_ROLE_KEY or SUPABASE_URL');
    return res.status(500).json({ error: 'Server configuration error' });
  }

  try {
    const { userId } = req.query;
    const { email, fullName, role, password } = req.body;

    if (!userId) {
      return res.status(400).json({ error: 'User ID is required' });
    }

    // Build update payload for auth user
    const authUpdate = {};
    if (email) authUpdate.email = email;
    if (password) authUpdate.password = password;
    if (fullName || role) {
      authUpdate.user_metadata = {};
      if (fullName) authUpdate.user_metadata.full_name = fullName;
      if (role) authUpdate.user_metadata.role = role;
    }

    // Update auth user using Supabase Admin API
    if (Object.keys(authUpdate).length > 0) {
      const response = await fetch(`${supabaseUrl}/auth/v1/admin/users/${userId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'apikey': serviceRoleKey,
          'Authorization': `Bearer ${serviceRoleKey}`,
        },
        body: JSON.stringify(authUpdate),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        console.error('Supabase admin updateUser error:', data);
        return res.status(response.status).json({ 
          error: data.message || data.error_description || 'Failed to update user' 
        });
      }
    }

    return res.status(200).json({ success: true, message: 'User updated successfully' });
  } catch (error) {
    console.error('Error in admin-update-user:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
