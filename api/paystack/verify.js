/**
 * API endpoint for verifying Paystack payment.
 * Moves the secret key to server-side to prevent client exposure.
 * Returns verification result + metadata for multi-course enrollment.
 *
 * Works in both Vercel serverless and the local Vite dev middleware
 * (see ../_lib/http.js for details).
 */

import { sendJson } from '../_lib/http.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return sendJson(res, 405, { error: 'Method not allowed' });
  }

  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  if (!secretKey) {
    console.error('Missing PAYSTACK_SECRET_KEY');
    return sendJson(res, 500, { error: 'Server configuration error' });
  }

  try {
    const { reference } = req.query || {};

    if (!reference) {
      return sendJson(res, 400, { error: 'Reference is required' });
    }

    const response = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${secretKey}`,
      },
    });

    const result = await response.json();

    if (!response.ok) {
      console.error('Paystack verification API error:', result);
      return sendJson(res, response.status || 502, {
        success: false,
        status: 'failed',
        reference,
        amount: 0,
        message: result.message || 'Verification failed',
      });
    }

    if (!result.status) {
      return sendJson(res, 200, {
        success: false,
        status: 'failed',
        reference,
        amount: 0,
        message: result.message || 'Verification failed',
      });
    }

    const transactionStatus = result.data.status;
    const isSuccess = transactionStatus === 'success';

    return sendJson(res, 200, {
      success: isSuccess,
      status: isSuccess ? 'completed' : transactionStatus,
      reference,
      amount: result.data.amount / 100, // Convert from kobo
      message: isSuccess ? 'Payment verified successfully' : `Payment ${transactionStatus}`,
      gatewayResponse: result.data,
      // Extract metadata for multi-course enrollment
      metadata: result.data.metadata || {},
      courseIds: result.data.metadata?.courseIds || [],
      couponCode: result.data.metadata?.couponCode || null,
      discount: result.data.metadata?.discount || 0,
      userId: result.data.metadata?.userId || null,
    });
  } catch (error) {
    console.error('Error in paystack verify:', error);
    return sendJson(res, 500, {
      success: false,
      status: 'failed',
      reference: (req.query && req.query.reference) || '',
      amount: 0,
      message: 'Internal server error',
    });
  }
}
