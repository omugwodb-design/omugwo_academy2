import { supabase } from '../lib/supabase';
import logger from '../lib/logger';
import apiClient from '../lib/api-client';

interface PaymentConfig {
  email: string;
  amount: number;
  currency?: string;
  courseId?: string;
  webinarId?: string;
  metadata?: Record<string, unknown>;
  callbackUrl?: string;
}

interface PaymentVerificationResult {
  success: boolean;
  status: 'completed' | 'pending' | 'failed' | 'abandoned';
  reference: string;
  amount: number;
  message: string;
  gatewayResponse?: Record<string, unknown>;
}

interface PaystackResponse {
  reference: string;
  status: string;
  message: string;
}

// Paystack Integration
export const paystackService = {
  async initializePayment(
    config: PaymentConfig
  ): Promise<{ authorizationUrl: string; reference: string; paymentId: string; accessCode: string } | null> {
    const { email, amount, currency = 'NGN', courseId, webinarId, metadata, callbackUrl } = config;
    
    try {
      const reference = `PSK_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

      // Create payment record in database first
      const { data: payment, error: dbError } = await supabase
        .from('payments')
        .insert({
          user_id: metadata?.userId as string,
          course_id: courseId,
          webinar_id: webinarId,
          amount,
          currency,
          provider: 'paystack',
          provider_reference: reference,
          metadata: metadata || {},
          status: 'pending',
          callback_url: callbackUrl,
        })
        .select('id, user_id, course_id, webinar_id, amount, currency, provider, provider_reference, status, created_at')
        .single();

      if (dbError) {
        logger.error('Failed to create payment record', dbError);
        throw dbError;
      }

      // Call server-side API route to initialize Paystack transaction (keeps secret key server-side)
      const response = await fetch('/api/paystack/initialize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          amount,
          currency,
          reference,
          callbackUrl: callbackUrl || `${window.location.origin}/checkout/success`,
          metadata: {
            ...metadata,
            payment_id: payment.id,
            course_id: courseId,
            courseIds: metadata?.courseIds || (courseId ? [courseId] : []),
            webinar_id: webinarId,
          },
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        logger.error('Paystack initialization failed', new Error(errorData.error || 'Unknown error'));
        throw new Error(errorData.error || 'Failed to initialize payment');
      }

      const result = await response.json();

      // Update payment with access code
      if (result.accessCode) {
        await supabase
          .from('payments')
          .update({ access_code: result.accessCode })
          .eq('id', payment.id);
      }

      logger.info('Paystack payment initialized', {
        reference,
        paymentId: payment.id,
        amount,
      });

      return {
        authorizationUrl: result.authorizationUrl,
        reference: result.reference || reference,
        paymentId: payment.id,
        accessCode: result.accessCode,
      };
    } catch (error) {
      logger.error('Paystack initialization error', error instanceof Error ? error : new Error(String(error)));
      return null;
    }
  },

  async verifyPayment(reference: string): Promise<PaymentVerificationResult> {
    try {
      // Call server-side API route to verify (keeps secret key server-side)
      const response = await fetch(`/api/paystack/verify?reference=${encodeURIComponent(reference)}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Paystack verification API error: ${response.status}`);
      }

      const result = await response.json();

      if (!result.success) {
        return {
          success: false,
          status: result.status || 'failed',
          reference,
          amount: 0,
          message: result.message || 'Verification failed',
        };
      }

      const isSuccess = result.success;
      const courseIds: string[] = result.courseIds || [];

      // Update payment record
      const { data: payment } = await supabase
        .from('payments')
        .select('*')
        .eq('provider_reference', reference)
        .single();

      if (payment) {
        const updateData: Record<string, unknown> = {
          status: isSuccess ? 'completed' : result.status,
          provider_response: result.gatewayResponse,
          verified_at: new Date().toISOString(),
        };

        if (isSuccess) {
          updateData.completed_at = result.gatewayResponse?.paid_at || new Date().toISOString();
        }

        await supabase
          .from('payments')
          .update(updateData)
          .eq('id', payment.id);

        // If successful, create enrollment(s) - support multi-course
        if (isSuccess) {
          const userId = result.userId || payment.user_id;
          const paymentCourseIds = courseIds.length > 0
            ? courseIds
            : (payment.course_id ? [payment.course_id] : []);

          for (const cid of paymentCourseIds) {
            await this.createEnrollment(userId, cid, payment.id);
          }
        }
      }

      logger.info('Paystack payment verified', {
        reference,
        status: result.status,
        success: isSuccess,
        courseIds,
      });

      return {
        success: isSuccess,
        status: isSuccess ? 'completed' : (result.status as PaymentVerificationResult['status']),
        reference,
        amount: result.amount,
        message: result.message,
        gatewayResponse: result.gatewayResponse,
      };
    } catch (error) {
      logger.error('Paystack verification error', error instanceof Error ? error : new Error(String(error)), { reference });
      
      return {
        success: false,
        status: 'failed',
        reference,
        amount: 0,
        message: error instanceof Error ? error.message : 'Verification failed',
      };
    }
  },

  async createEnrollment(userId: string, courseId: string, paymentId: string): Promise<void> {
    try {
      // Check if enrollment already exists
      const { data: existingEnrollment } = await supabase
        .from('enrollments')
        .select('*')
        .eq('user_id', userId)
        .eq('course_id', courseId)
        .maybeSingle();

      if (existingEnrollment) {
        logger.info('Enrollment already exists', { userId, courseId });
        return;
      }

      const { data: enrollment, error } = await supabase
        .from('enrollments')
        .insert({
          user_id: userId,
          course_id: courseId,
          status: 'active',
          progress: 0,
          enrolled_at: new Date().toISOString(),
          metadata: { payment_id: paymentId },
        })
        .select('id, user_id, course_id, status, progress, enrolled_at')
        .single();

      if (error) throw error;

      logger.info('Enrollment created after payment', { enrollmentId: enrollment.id, userId, courseId });
    } catch (error) {
      logger.error('Failed to create enrollment after payment', error instanceof Error ? error : new Error(String(error)));
    }
  },

  // Initialize Paystack inline popup
  openPopup(config: {
    email: string;
    amount: number;
    reference: string;
    onSuccess: (response: unknown) => void;
    onClose: () => void;
  }) {
    const publicKey = import.meta.env.VITE_PAYSTACK_PUBLIC_KEY;
    
    // @ts-expect-error - Paystack is loaded via script tag
    if (typeof window.PaystackPop !== 'undefined') {
      // @ts-expect-error
      const handler = window.PaystackPop.setup({
        key: publicKey,
        email: config.email,
        amount: config.amount * 100, // Convert to kobo
        currency: 'NGN',
        ref: config.reference,
        callback: config.onSuccess,
        onClose: config.onClose,
      });
      handler.openIframe();
    } else {
      logger.error('Paystack script not loaded');
      throw new Error('Paystack script not loaded. Please refresh the page.');
    }
  },
};

// Stripe Integration
export const stripeService = {
  async createCheckoutSession(
    config: PaymentConfig
  ): Promise<{ sessionId: string; url: string; paymentId: string } | null> {
    const { email, amount, currency = 'USD', courseId, webinarId, metadata, callbackUrl } = config;
    
    try {
      // Create payment record first
      const { data: payment, error: dbError } = await supabase
        .from('payments')
        .insert({
          user_id: metadata?.userId as string,
          course_id: courseId,
          webinar_id: webinarId,
          amount,
          currency,
          provider: 'stripe',
          metadata: metadata || {},
          status: 'pending',
          callback_url: callbackUrl,
        })
        .select('id, user_id, course_id, webinar_id, amount, currency, provider, status, created_at')
        .single();

      if (dbError) {
        logger.error('Failed to create payment record for Stripe', dbError);
        throw dbError;
      }

      // Call backend to create Stripe checkout session
      const response = await fetch('/api/stripe/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          amount: amount * 100, // Convert to cents
          currency: currency.toLowerCase(),
          courseId,
          webinarId,
          paymentId: payment.id,
          metadata: {
            ...metadata,
            payment_id: payment.id,
          },
          successUrl: `${callbackUrl || window.location.origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
          cancelUrl: `${window.location.origin}/checkout`,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to create checkout session');
      }

      const result = await response.json();

      // Update payment with Stripe session ID
      await supabase
        .from('payments')
        .update({ provider_reference: result.sessionId })
        .eq('id', payment.id);

      logger.info('Stripe checkout session created', {
        sessionId: result.sessionId,
        paymentId: payment.id,
      });

      return {
        sessionId: result.sessionId,
        url: result.url,
        paymentId: payment.id,
      };
    } catch (error) {
      logger.error('Stripe session creation error', error instanceof Error ? error : new Error(String(error)));
      
      // Fallback to client-side redirect if API fails
      logger.warn('Falling back to client-side Stripe redirect');
      return null;
    }
  },

  async verifySession(sessionId: string): Promise<PaymentVerificationResult> {
    try {
      // Call backend to verify session
      const response = await fetch(`/api/stripe/verify-session?session_id=${sessionId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Stripe API error: ${response.status}`);
      }

      const session = await response.json();

      const isSuccess = session.payment_status === 'paid';
      const status: PaymentVerificationResult['status'] = 
        session.status === 'expired' ? 'abandoned' :
        isSuccess ? 'completed' : 
        session.payment_status === 'unpaid' ? 'pending' : 'failed';

      // Update payment record
      const { data: payment } = await supabase
        .from('payments')
        .select('*')
        .eq('provider_reference', sessionId)
        .single();

      if (payment) {
        const updateData: Record<string, unknown> = {
          status,
          provider_response: session,
          verified_at: new Date().toISOString(),
        };

        if (isSuccess) {
          updateData.completed_at = new Date().toISOString();
        }

        await supabase
          .from('payments')
          .update(updateData)
          .eq('id', payment.id);

        // Create enrollment if successful
        if (isSuccess && payment.course_id) {
          await this.createEnrollment(payment.user_id, payment.course_id, payment.id);
        }
      }

      logger.info('Stripe session verified', {
        sessionId,
        status,
        success: isSuccess,
      });

      return {
        success: isSuccess,
        status,
        reference: sessionId,
        amount: session.amount_total ? session.amount_total / 100 : 0,
        message: isSuccess ? 'Payment verified successfully' : `Payment ${status}`,
        gatewayResponse: session,
      };
    } catch (error) {
      logger.error('Stripe verification error', error instanceof Error ? error : new Error(String(error)), { sessionId });
      
      return {
        success: false,
        status: 'failed',
        reference: sessionId,
        amount: 0,
        message: error instanceof Error ? error.message : 'Verification failed',
      };
    }
  },

  async createEnrollment(userId: string, courseId: string, paymentId: string): Promise<void> {
    try {
      // Check if enrollment already exists
      const { data: existingEnrollment } = await supabase
        .from('enrollments')
        .select('*')
        .eq('user_id', userId)
        .eq('course_id', courseId)
        .maybeSingle();

      if (existingEnrollment) {
        logger.info('Enrollment already exists', { userId, courseId });
        return;
      }

      const { data: enrollment, error } = await supabase
        .from('enrollments')
        .insert({
          user_id: userId,
          course_id: courseId,
          status: 'active',
          progress: 0,
          enrolled_at: new Date().toISOString(),
          metadata: { payment_id: paymentId },
        })
        .select('id, user_id, course_id, status, progress, enrolled_at')
        .single();

      if (error) throw error;

      logger.info('Enrollment created after Stripe payment', { enrollmentId: enrollment.id, userId, courseId });
    } catch (error) {
      logger.error('Failed to create enrollment after Stripe payment', error instanceof Error ? error : new Error(String(error)));
    }
  },

  // Redirect to Stripe Checkout
  async redirectToCheckout(sessionId: string): Promise<{ error?: Error }> {
    const publicKey = import.meta.env.VITE_STRIPE_PUBLIC_KEY;
    
    // @ts-expect-error - Stripe is loaded via script tag
    if (typeof window.Stripe !== 'undefined') {
      // @ts-expect-error
      const stripe = window.Stripe(publicKey);
      const { error } = await stripe.redirectToCheckout({ sessionId });
      
      if (error) {
        logger.error('Stripe redirect error', new Error(error.message));
        return { error };
      }
      
      return {};
    } else {
      const error = new Error('Stripe script not loaded. Please refresh the page.');
      logger.error('Stripe redirect error', error);
      return { error };
    }
  },
};

// Unified Payment Service
export const paymentService = {
  async processPayment(
    provider: 'paystack' | 'stripe',
    config: PaymentConfig
  ) {
    if (provider === 'paystack') {
      return paystackService.initializePayment(config);
    } else {
      return stripeService.createCheckoutSession(config);
    }
  },

  async verifyPayment(
    provider: 'paystack' | 'stripe',
    reference: string
  ): Promise<PaymentVerificationResult> {
    if (provider === 'paystack') {
      return paystackService.verifyPayment(reference);
    } else {
      return stripeService.verifySession(reference);
    }
  },

  async handleWebhook(provider: 'paystack' | 'stripe', payload: unknown): Promise<void> {
    try {
      if (provider === 'paystack') {
        // Handle Paystack webhook
        const event = payload as { event: string; data: { reference: string; status: string } };
        
        if (event.event === 'charge.success') {
          await paystackService.verifyPayment(event.data.reference);
        }
      } else {
        // Handle Stripe webhook
        const event = payload as { type: string; data: { object: { id: string; payment_status: string } } };
        
        if (event.type === 'checkout.session.completed') {
          await stripeService.verifySession(event.data.object.id);
        }
      }
    } catch (error) {
      logger.error('Webhook handling error', error instanceof Error ? error : new Error(String(error)));
      throw error;
    }
  },

  formatPrice(amount: number, currency: string = 'NGN'): string {
    const formatter = new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency,
      minimumFractionDigits: 0,
    });
    return formatter.format(amount);
  },

  calculateDiscount(originalPrice: number, discountedPrice: number): number {
    if (originalPrice <= 0) return 0;
    return Math.round(((originalPrice - discountedPrice) / originalPrice) * 100);
  },

  // Retry failed payment verifications
  async retryVerification(
    provider: 'paystack' | 'stripe',
    reference: string,
    maxRetries: number = 3
  ): Promise<PaymentVerificationResult> {
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      const result = await this.verifyPayment(provider, reference);
      
      if (result.success || result.status === 'failed') {
        return result;
      }
      
      // Wait before retrying (exponential backoff)
      if (attempt < maxRetries) {
        await new Promise(resolve => setTimeout(resolve, 1000 * Math.pow(2, attempt - 1)));
      }
    }
    
    return {
      success: false,
      status: 'failed',
      reference,
      amount: 0,
      message: 'Max retries exceeded',
    };
  },
};

export default paymentService;
export type { PaymentConfig, PaymentVerificationResult };
