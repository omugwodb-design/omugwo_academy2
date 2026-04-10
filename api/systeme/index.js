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
      return json(res, 400, { success: false, error: 'API key not configured' });
    }
    const response = await systemeFetch('/api/users/me');
    if (response.ok) {
      const data = await response.json();
      json(res, 200, { success: true, user: data });
    } else {
      const error = await response.text();
      json(res, 400, { success: false, error: `API returned ${response.status}: ${error}` });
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
    const supabase = getSupabaseAdmin();
    
    // Fetch courses from Systeme.io
    const response = await systemeFetch('/api/courses');
    if (!response.ok) {
      return json(res, 400, { error: 'Failed to fetch courses from Systeme.io' });
    }
    
    const courses = await response.json();
    
    // Store in database
    for (const course of (courses.items || courses)) {
      await supabase.from('systeme_courses').upsert({
        systeme_id: course.id,
        name: course.name,
        slug: course.slug,
        metadata: course,
        updated_at: new Date().toISOString(),
      }, { onConflict: 'systeme_id' });
    }

    json(res, 200, { success: true, count: (courses.items || courses).length });
  } catch (error) {
    json(res, 500, { error: error.message });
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
