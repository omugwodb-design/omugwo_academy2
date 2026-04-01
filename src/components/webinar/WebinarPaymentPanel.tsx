import React from 'react';
import { CreditCard, Lock, CheckCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useWebinarPayment } from '../../hooks/useWebinarPayment';
import { Button } from '../ui/Button';
import { formatPrice } from '../../lib/utils';

interface WebinarPaymentPanelProps {
  webinarId: string;
  price: number;
  currency?: string;
  onPaymentSuccess?: () => void;
}

export const WebinarPaymentPanel: React.FC<WebinarPaymentPanelProps> = ({
  webinarId,
  price,
  currency = 'NGN',
  onPaymentSuccess,
}) => {
  const { isProcessing, initializePayment, checkPaymentStatus } = useWebinarPayment();

  const handlePayment = async () => {
    const reference = await initializePayment(webinarId, price, currency);
    if (reference) {
      onPaymentSuccess?.();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl p-6 text-white"
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
          <CreditCard className="w-6 h-6 text-white" />
        </div>
        
        <div className="flex-1">
          <h3 className="text-xl font-bold mb-1">Premium Webinar</h3>
          <p className="text-primary-100 text-sm mb-4">
            This is a paid webinar. Complete payment to secure your spot.
          </p>

          <div className="flex items-center justify-between mb-4 p-3 bg-white/10 rounded-xl">
            <span className="text-primary-100">Entry Fee</span>
            <span className="text-2xl font-bold">{formatPrice(price, currency)}</span>
          </div>

          <div className="space-y-2 mb-4">
            <div className="flex items-center gap-2 text-sm text-primary-100">
              <CheckCircle className="w-4 h-4" />
              <span>Live access to webinar</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-primary-100">
              <CheckCircle className="w-4 h-4" />
              <span>Replay access for 30 days</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-primary-100">
              <CheckCircle className="w-4 h-4" />
              <span>Q&A with instructor</span>
            </div>
          </div>

          <Button
            onClick={handlePayment}
            disabled={isProcessing}
            className="w-full bg-white text-primary-700 hover:bg-gray-100"
          >
            {isProcessing ? (
              <>
                <div className="w-4 h-4 border-2 border-primary-600 border-t-transparent rounded-full animate-spin mr-2" />
                Processing...
              </>
            ) : (
              <>
                Pay {formatPrice(price, currency)}
                <ArrowRight className="w-4 h-4 ml-2" />
              </>
            )}
          </Button>

          <div className="flex items-center justify-center gap-2 mt-4 text-xs text-primary-200">
            <Lock className="w-3 h-3" />
            <span>Secure payment powered by Paystack</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
