/**
 * API endpoint for verifying Paystack payment
 * Moves secret key to server-side to prevent client exposure
 * Returns verification result + metadata for multi-course enrollment
 */

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  if (!secretKey) {
    console.error('Missing PAYSTACK_SECRET_KEY');
    return res.status(500).json({ error: 'Server configuration error' });
  }

  try {
    const { reference } = req.query;

    if (!reference) {
      return res.status(400).json({ error: 'Reference is required' });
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
      return res.status(response.status).json({
        success: false,
        status: 'failed',
        reference,
        amount: 0,
        message: result.message || 'Verification failed',
      });
    }

    if (!result.status) {
      return res.status(200).json({
        success: false,
        status: 'failed',
        reference,
        amount: 0,
        message: result.message || 'Verification failed',
      });
    }

    const transactionStatus = result.data.status;
    const isSuccess = transactionStatus === 'success';

    return res.status(200).json({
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
    return res.status(500).json({
      success: false,
      status: 'failed',
      reference: req.query.reference || '',
      amount: 0,
      message: 'Internal server error',
    });
  }
}
