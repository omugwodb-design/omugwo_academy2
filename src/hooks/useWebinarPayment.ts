import { useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../stores/authStore';
import { toast } from 'react-hot-toast';

export interface PaymentDetails {
  webinarId: string;
  amount: number;
  currency: string;
  provider: 'paystack' | 'flutterwave';
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  reference: string;
}

export function useWebinarPayment() {
  const { user } = useAuthStore();
  const [isProcessing, setIsProcessing] = useState(false);

  // Initialize payment for paid webinar
  const initializePayment = useCallback(async (
    webinarId: string,
    amount: number,
    currency: string = 'NGN'
  ): Promise<string | null> => {
    if (!user) {
      toast.error('Please login to make payment');
      return null;
    }

    setIsProcessing(true);
    try {
      // Create payment record
      const reference = `WEB-${webinarId}-${Date.now()}`;
      
      const { error: paymentError } = await supabase
        .from('webinar_payments')
        .insert({
          webinar_id: webinarId,
          user_id: user.id,
          amount,
          currency,
          status: 'pending',
          reference,
          created_at: new Date().toISOString(),
        });

      if (paymentError) throw paymentError;

      // Call Edge Function to initialize payment
      const { data, error } = await supabase.functions.invoke('initialize-webinar-payment', {
        body: {
          webinarId,
          amount,
          currency,
          email: user.email,
          reference,
          callbackUrl: `${window.location.origin}/webinars/payment/callback`,
        },
      });

      if (error) throw error;

      // Redirect to payment provider
      if (data?.authorization_url) {
        window.location.href = data.authorization_url;
        return reference;
      }

      toast.error('Failed to initialize payment');
      return null;
    } catch (err) {
      console.error('Payment initialization error:', err);
      toast.error('Failed to initialize payment');
      return null;
    } finally {
      setIsProcessing(false);
    }
  }, [user]);

  // Verify payment after callback
  const verifyPayment = useCallback(async (reference: string): Promise<boolean> => {
    try {
      const { data, error } = await supabase.functions.invoke('verify-webinar-payment', {
        body: { reference },
      });

      if (error) throw error;

      if (data?.status === 'success') {
        // Update payment status
        await supabase
          .from('webinar_payments')
          .update({
            status: 'completed',
            paid_at: new Date().toISOString(),
            transaction_id: data.transaction_id,
          })
          .eq('reference', reference);

        // Auto-register user for webinar
        const { data: payment } = await supabase
          .from('webinar_payments')
          .select('webinar_id, user_id')
          .eq('reference', reference)
          .single();

        if (payment) {
          await supabase.from('webinar_registrations').insert({
            webinar_id: payment.webinar_id,
            user_id: payment.user_id,
            payment_reference: reference,
          });
        }

        toast.success('Payment successful! You are now registered.');
        return true;
      } else {
        await supabase
          .from('webinar_payments')
          .update({ status: 'failed' })
          .eq('reference', reference);

        toast.error('Payment verification failed');
        return false;
      }
    } catch (err) {
      console.error('Payment verification error:', err);
      toast.error('Failed to verify payment');
      return false;
    }
  }, []);

  // Check if user has paid for webinar
  const checkPaymentStatus = useCallback(async (webinarId: string): Promise<boolean> => {
    if (!user) return false;

    try {
      const { data, error } = await supabase
        .from('webinar_payments')
        .select('status')
        .eq('webinar_id', webinarId)
        .eq('user_id', user.id)
        .eq('status', 'completed')
        .maybeSingle();

      if (error) throw error;

      return !!data;
    } catch (err) {
      console.error('Error checking payment status:', err);
      return false;
    }
  }, [user]);

  return {
    isProcessing,
    initializePayment,
    verifyPayment,
    checkPaymentStatus,
  };
}
