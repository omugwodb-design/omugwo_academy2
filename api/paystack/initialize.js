/**
 * API endpoint for initializing Paystack payment.
 * Moves the secret key to server-side to prevent client exposure.
 *
 * Works in both Vercel serverless and the local Vite dev middleware
 * (see ../_lib/http.js for details).
 */

import { sendJson, readBody } from '../_lib/http.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { error: 'Method not allowed' });
  }

  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  if (!secretKey) {
    console.error('Missing PAYSTACK_SECRET_KEY');
    return sendJson(res, 500, { error: 'Server configuration error' });
  }

  let body;
  try {
    body = await readBody(req);
  } catch (e) {
    console.error('Failed to read body:', e);
    return sendJson(res, 400, { error: 'Invalid request body' });
  }

  try {
    const { email, amount, currency, reference, callbackUrl, metadata } = body || {};

    if (!email || !amount || !reference) {
      return sendJson(res, 400, { error: 'Email, amount, and reference are required' });
    }

    const response = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${secretKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        amount: Math.round(amount * 100), // Convert to kobo
        currency: currency || 'NGN',
        reference,
        callback_url: callbackUrl || `${process.env.VITE_APP_URL || 'https://omugwo-academy.vercel.app'}/checkout/success`,
        metadata: metadata || {},
      }),
    });

    const result = await response.json();

    if (!response.ok || !result.status) {
      console.error('Paystack initialization failed:', result);
      return sendJson(res, response.status || 502, {
        error: result.message || 'Failed to initialize payment',
      });
    }

    return sendJson(res, 200, {
      authorizationUrl: result.data.authorization_url,
      reference: result.data.reference,
      accessCode: result.data.access_code,
    });
  } catch (error) {
    console.error('Error in paystack initialize:', error);
    return sendJson(res, 500, { error: 'Internal server error' });
  }
}
