/**
 * API endpoint for creating users via Supabase Admin API
 * Uses service role key server-side to avoid exposing it to the client
 */

export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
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
    const { email, fullName, role } = req.body;

    if (!email || !fullName) {
      return res.status(400).json({ error: 'Email and full name are required' });
    }

    // Create user using Supabase Admin API with service role key
    const response = await fetch(`${supabaseUrl}/auth/v1/admin/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': serviceRoleKey,
        'Authorization': `Bearer ${serviceRoleKey}`,
      },
      body: JSON.stringify({
        email,
        email_confirm: true,
        user_metadata: {
          full_name: fullName,
          role: role || 'student',
        },
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Supabase admin createUser error:', data);
      return res.status(response.status).json({ 
        error: data.message || data.error_description || 'Failed to create user' 
      });
    }

    return res.status(200).json({ success: true, data });
  } catch (error) {
    console.error('Error in admin-create-user:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
