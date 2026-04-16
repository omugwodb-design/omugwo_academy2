/**
 * API endpoint for initializing Paystack payment
 * Moves secret key to server-side to prevent client exposure
 */

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  if (!secretKey) {
    console.error('Missing PAYSTACK_SECRET_KEY');
    return res.status(500).json({ error: 'Server configuration error' });
  }

  try {
    const { email, amount, currency, reference, callbackUrl, metadata } = req.body;

    if (!email || !amount || !reference) {
      return res.status(400).json({ error: 'Email, amount, and reference are required' });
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
      return res.status(response.status).json({
        error: result.message || 'Failed to initialize payment',
      });
    }

    return res.status(200).json({
      authorizationUrl: result.data.authorization_url,
      reference: result.data.reference,
      accessCode: result.data.access_code,
    });
  } catch (error) {
    console.error('Error in paystack initialize:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
