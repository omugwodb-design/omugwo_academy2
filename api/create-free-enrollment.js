/**
 * Server-side API route for free course enrollment.
 *
 * Replaces the call to create_free_enrollment() RPC which has two overloads
 * (_course_id => text AND _course_id => uuid), causing PostgREST PGRST203.
 *
 * This endpoint uses the service role key (never exposed to clients) to:
 *  1. Upsert the user row in the public.users table
 *  2. Insert the enrollment record in public.enrollments
 *  3. Return the enrollment result
 *
 * Compatible with both Vercel serverless (where req.body / res.status() are
 * available) and the local Vite dev middleware (which passes raw Node req/res
 * with neither — bodies must be read off the stream and responses sent via
 * res.statusCode + res.end()).
 */

import { sendJson, readBody } from './_lib/http.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { error: 'Method not allowed' });
  }

  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;

  if (!serviceRoleKey || !supabaseUrl) {
    console.error('[create-free-enrollment] Missing SUPABASE_SERVICE_ROLE_KEY or SUPABASE_URL');
    return sendJson(res, 500, { error: 'Server configuration error' });
  }

  let body;
  try {
    body = await readBody(req);
  } catch (e) {
    console.error('[create-free-enrollment] Failed to read body:', e);
    return sendJson(res, 400, { error: 'Invalid request body' });
  }

  const { user_id, course_id, status = 'active', user_email, user_name } = body || {};

  if (!user_id || !course_id) {
    return sendJson(res, 400, { error: 'user_id and course_id are required' });
  }

  const headers = {
    'apikey': serviceRoleKey,
    'Authorization': `Bearer ${serviceRoleKey}`,
    'Content-Type': 'application/json',
    'Prefer': 'return=representation',
  };

  try {
    // 1. Upsert user row (service role bypasses RLS)
    const userPayload = {
      id: user_id,
      email: user_email || `${user_id}@guest.omugwo.academy`,
      full_name: user_name || 'Guest User',
    };

    const userRes = await fetch(`${supabaseUrl}/rest/v1/users?on_conflict=id`, {
      method: 'POST',
      headers: { ...headers, 'Prefer': 'resolution=merge-duplicates,return=minimal' },
      body: JSON.stringify(userPayload),
    });

    if (!userRes.ok && userRes.status !== 409) {
      const userErr = await userRes.text();
      console.warn('[create-free-enrollment] User upsert warning (non-fatal):', userErr);
    }

    // 2. Check for existing enrollment (avoid duplicate)
    const existingRes = await fetch(
      `${supabaseUrl}/rest/v1/enrollments?user_id=eq.${user_id}&course_id=eq.${course_id}&select=id,status&limit=1`,
      { headers }
    );
    const existing = existingRes.ok ? await existingRes.json() : [];

    let enrollmentId;
    const isGuest = !body.authenticated_user;

    if (existing && existing.length > 0) {
      // Already enrolled — just return existing enrollment
      enrollmentId = existing[0].id;
    } else {
      // 3. Insert new enrollment
      const enrollmentPayload = {
        user_id,
        course_id,
        status,
        enrolled_at: new Date().toISOString(),
      };

      const enrollRes = await fetch(`${supabaseUrl}/rest/v1/enrollments`, {
        method: 'POST',
        headers,
        body: JSON.stringify(enrollmentPayload),
      });

      if (!enrollRes.ok) {
        const enrollErr = await enrollRes.text();
        console.error('[create-free-enrollment] Enrollment insert error:', enrollErr);
        return sendJson(res, 500, { error: 'Failed to create enrollment', details: enrollErr });
      }

      const enrollData = await enrollRes.json();
      enrollmentId = Array.isArray(enrollData) ? enrollData[0]?.id : enrollData?.id;
    }

    return sendJson(res, 200, {
      success: true,
      enrollment_id: enrollmentId,
      user_id,
      is_guest: isGuest,
      email: user_email,
    });

  } catch (error) {
    console.error('[create-free-enrollment] Unexpected error:', error);
    return sendJson(res, 500, { error: 'Internal server error' });
  }
}
