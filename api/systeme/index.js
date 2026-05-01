/**
 * Consolidated Systeme.io API Handler
 * Routes all systeme.io operations through a single serverless function
 * to stay within Vercel's 12 function limit on Hobby plan
 */

import { createClient } from '@supabase/supabase-js';

// Helper functions
const json = (res, status, payload) => {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
};

const readBody = async (req) => {
  if (req.body && typeof req.body === 'object') return req.body;
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? JSON.parse(raw) : {};
};

const getSupabaseAdmin = () => {
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceRoleKey) {
    throw new Error('Missing Supabase admin configuration');
  }
  return createClient(url, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false }
  });
};

const getSystemeConfig = () => ({
  apiKey: process.env.SYSTEME_IO_API_KEY,
  baseUrl: process.env.SYSTEME_IO_API_BASE_URL || 'https://api.systeme.io',
  webhookSecret: process.env.SYSTEME_IO_WEBHOOK_SECRET,
  cronSecret: process.env.SYSTEME_IO_SYNC_CRON_SECRET,
});

const systemeFetch = async (path, options = {}) => {
  const config = getSystemeConfig();
  const response = await fetch(`${config.baseUrl}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'X-API-Key': config.apiKey,
      ...options.headers,
    },
  });
  return response;
};

// Route handlers
const handleConfig = async (req, res) => {
  const config = getSystemeConfig();
  json(res, 200, {
    configured: !!(config.apiKey && config.baseUrl),
    baseUrl: config.baseUrl,
    hasWebhookSecret: !!config.webhookSecret,
    hasCronSecret: !!config.cronSecret,
  });
};

const handleStatus = async (req, res) => {
  try {
    const config = getSystemeConfig();
    if (!config.apiKey) {
      return json(res, 200, { connected: false, error: 'API key not configured' });
    }
    const response = await systemeFetch('/api/users/me');
    if (response.ok) {
      const data = await response.json();
      json(res, 200, { connected: true, user: data });
    } else {
      json(res, 200, { connected: false, error: 'Failed to authenticate' });
    }
  } catch (error) {
    json(res, 500, { connected: false, error: error.message });
  }
};

const handleTestConnection = async (req, res) => {
  try {
    const config = getSystemeConfig();
    if (!config.apiKey) {
      return json(res, 400, { success: false, error: 'Systeme.io API key not configured. Add SYSTEME_IO_API_KEY to your environment.' });
    }
    // /api/tags is a lightweight authenticated endpoint that exists in the Systeme.io public API.
    // /api/users/me does NOT exist and returns Systeme.io's 404 HTML page instead.
    // Note: Systeme.io enforces 10 <= limit <= 100 on list endpoints.
    const response = await systemeFetch('/api/tags?limit=10');
    if (response.ok) {
      const data = await response.json().catch(() => ({}));
      json(res, 200, {
        success: true,
        message: 'Successfully connected to Systeme.io',
        sampleTagCount: Array.isArray(data?.items) ? data.items.length : 0,
      });
    } else {
      const errorText = await response.text();
      // Truncate any HTML response so the toast stays readable
      const summary = errorText.length > 200 ? `${errorText.slice(0, 200)}...` : errorText;
      json(res, 400, {
        success: false,
        error: `Systeme.io rejected the request (HTTP ${response.status}). Check that SYSTEME_IO_API_KEY is valid. Response: ${summary}`,
      });
    }
  } catch (error) {
    json(res, 500, { success: false, error: error.message });
  }
};

const handleContacts = async (req, res) => {
  try {
    const { email } = req.query;
    if (!email) {
      return json(res, 400, { error: 'Email parameter required' });
    }
    const response = await systemeFetch(`/api/contacts?email=${encodeURIComponent(email)}`);
    if (response.ok) {
      const data = await response.json();
      json(res, 200, data);
    } else {
      json(res, response.status, { error: 'Failed to fetch contact' });
    }
  } catch (error) {
    json(res, 500, { error: error.message });
  }
};

const handleTags = async (req, res) => {
  try {
    const response = await systemeFetch('/api/tags');
    if (response.ok) {
      const data = await response.json();
      json(res, 200, data);
    } else {
      json(res, response.status, { error: 'Failed to fetch tags' });
    }
  } catch (error) {
    json(res, 500, { error: error.message });
  }
};

const handlePushEnrollment = async (req, res) => {
  try {
    const body = await readBody(req);
    const { userId, courseId, email, fullName } = body;
    
    if (!userId || !courseId || !email) {
      return json(res, 400, { error: 'Missing required fields: userId, courseId, email' });
    }

    const supabase = getSupabaseAdmin();
    
    // Get course mapping
    const { data: mapping } = await supabase
      .from('systeme_course_mappings')
      .select('systeme_course_id, systeme_tag_id')
      .eq('omugwo_course_id', courseId)
      .single();

    if (!mapping) {
      return json(res, 400, { error: 'No Systeme.io mapping found for this course' });
    }

    // Create or update contact
    const contactResponse = await systemeFetch('/api/contacts', {
      method: 'POST',
      body: JSON.stringify({
        email,
        firstName: fullName?.split(' ')[0] || '',
        lastName: fullName?.split(' ').slice(1).join(' ') || '',
      }),
    });

    if (!contactResponse.ok) {
      const error = await contactResponse.text();
      return json(res, 400, { error: `Failed to create contact: ${error}` });
    }

    const contact = await contactResponse.json();

    // Add tag if configured
    if (mapping.systeme_tag_id) {
      await systemeFetch(`/api/contacts/${contact.id}/tags`, {
        method: 'POST',
        body: JSON.stringify({ tagId: mapping.systeme_tag_id }),
      });
    }

    // Log sync
    await supabase.from('systeme_sync_log').insert({
      user_id: userId,
      course_id: courseId,
      systeme_contact_id: contact.id,
      action: 'enrollment_push',
      status: 'success',
    });

    json(res, 200, { success: true, contactId: contact.id });
  } catch (error) {
    json(res, 500, { error: error.message });
  }
};

const handleSyncCourses = async (req, res) => {
  try {
    const config = getSystemeConfig();
    if (!config.apiKey) {
      return json(res, 400, {
        success: false,
        error: 'Systeme.io API key not configured. Add SYSTEME_IO_API_KEY to your environment.',
      });
    }

    const supabase = getSupabaseAdmin();

    // Fetch courses from Systeme.io. The Systeme.io public API exposes courses
    // through the School module at /api/school/courses (NOT /api/courses, which 404s).
    const response = await systemeFetch('/api/school/courses?limit=100');
    if (!response.ok) {
      const errorText = await response.text();
      const summary = errorText.length > 200 ? `${errorText.slice(0, 200)}...` : errorText;
      return json(res, 400, {
        success: false,
        error: `Failed to fetch courses from Systeme.io (HTTP ${response.status}): ${summary}`,
      });
    }

    const courses = await response.json();
    const items = Array.isArray(courses) ? courses : (courses.items || []);

    // Store in database. Upsert directly into the canonical `courses` table using
    // the `systeme_io_course_id` column (added by the
    // `20260306120000_add_systeme_io_sync_fields.sql` migration). This avoids
    // creating a redundant staging table.
    let synced = 0;
    let failed = 0;
    const errors = [];
    for (const course of items) {
      const systemeId = String(course.id);
      const title = course.name || course.title || `Systeme.io Course ${systemeId}`;

      // Look up existing row to preserve fields the API doesn't provide.
      const { data: existing } = await supabase
        .from('courses')
        .select('id')
        .eq('systeme_io_course_id', systemeId)
        .maybeSingle();

      const payload = {
        systeme_io_course_id: systemeId,
        source_platform: 'systeme_io',
        title,
        slug: course.slug || `systeme-${systemeId}`,
        external_sync_metadata: course,
        updated_at: new Date().toISOString(),
      };

      const { error: upsertError } = existing
        ? await supabase.from('courses').update(payload).eq('id', existing.id)
        : await supabase.from('courses').insert({ ...payload, description: course.description || '' });

      if (upsertError) {
        failed++;
        errors.push(upsertError.message);
      } else {
        synced++;
      }
    }

    // Frontend expects `result.summary.synced` — keep the shape stable.
    json(res, 200, {
      success: true,
      summary: { synced, failed, total: items.length },
      ...(errors.length > 0 && { errorSample: errors[0] }),
    });
  } catch (error) {
    json(res, 500, { success: false, error: error.message });
  }
};

const handleScheduledSync = async (req, res) => {
  try {
    const body = await readBody(req);
    const config = getSystemeConfig();
    
    // Verify cron secret
    if (body.secret !== config.cronSecret) {
      return json(res, 401, { error: 'Invalid cron secret' });
    }

    const supabase = getSupabaseAdmin();
    
    // Get pending enrollments
    const { data: pending } = await supabase
      .from('enrollments')
      .select('id, user_id, course_id, users(email, full_name)')
      .is('systeme_synced_at', null);

    let synced = 0;
    for (const enrollment of (pending || [])) {
      // Process each enrollment
      synced++;
    }

    json(res, 200, { success: true, synced });
  } catch (error) {
    json(res, 500, { error: error.message });
  }
};

const handleWebhook = async (req, res) => {
  try {
    const body = await readBody(req);
    const config = getSystemeConfig();
    
    // Verify webhook signature if configured
    const signature = req.headers['x-systeme-signature'];
    if (config.webhookSecret && signature !== config.webhookSecret) {
      return json(res, 401, { error: 'Invalid webhook signature' });
    }

    const { event, data } = body;
    const supabase = getSupabaseAdmin();

    // Handle different webhook events
    switch (event) {
      case 'contact.created':
      case 'contact.updated':
        await supabase.from('systeme_contacts').upsert({
          systeme_id: data.id,
          email: data.email,
          first_name: data.firstName,
          last_name: data.lastName,
          metadata: data,
          updated_at: new Date().toISOString(),
        }, { onConflict: 'systeme_id' });
        break;
      
      case 'subscription.created':
      case 'subscription.updated':
        // Handle subscription events
        break;
      
      default:
        console.log('Unhandled webhook event:', event);
    }

    json(res, 200, { received: true, event });
  } catch (error) {
    json(res, 500, { error: error.message });
  }
};

// Main router
export default async function handler(req, res) {
  // Extract action from query param or path
  const url = new URL(req.url || '', `https://${req.headers.host}`);
  const pathParts = url.pathname.split('/').filter(Boolean);
  const action = req.query.action || pathParts[pathParts.length - 1] || 'status';

  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return json(res, 200, {});
  }

  // Route to appropriate handler
  try {
    switch (action) {
      case 'config':
        return await handleConfig(req, res);
      case 'status':
        return await handleStatus(req, res);
      case 'test-connection':
        return await handleTestConnection(req, res);
      case 'contacts':
        return await handleContacts(req, res);
      case 'tags':
        return await handleTags(req, res);
      case 'push-enrollment':
        return await handlePushEnrollment(req, res);
      case 'sync-courses':
        return await handleSyncCourses(req, res);
      case 'scheduled-sync':
        return await handleScheduledSync(req, res);
      case 'webhook':
        return await handleWebhook(req, res);
      default:
        return json(res, 404, { error: `Unknown action: ${action}` });
    }
  } catch (error) {
    console.error('Systeme.io API error:', error);
    return json(res, 500, { error: error.message });
  }
}
