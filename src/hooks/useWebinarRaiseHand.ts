import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../stores/authStore';
import { toast } from 'react-hot-toast';

export interface RaisedHand {
  id: string;
  user_id: string;
  webinar_id: string;
  is_raised: boolean;
  raised_at: string;
  acknowledged_at: string | null;
  user?: {
    full_name: string;
    avatar_url: string;
  };
}

export function useWebinarRaiseHand(webinarId: string) {
  const { user } = useAuthStore();
  const [raisedHands, setRaisedHands] = useState<RaisedHand[]>([]);
  const [isRaised, setIsRaised] = useState(false);

  const fetchRaisedHands = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('webinar_raised_hands')
        .select(`
          *,
          user:user_id (full_name, avatar_url)
        `)
        .eq('webinar_id', webinarId)
        .eq('is_raised', true)
        .is('acknowledged_at', null)
        .order('raised_at', { ascending: true });

      if (error) throw error;

      const formattedData = (data || []).map(item => ({
        ...item,
        user: item.user?.[0] || null,
      }));

      setRaisedHands(formattedData);

      // Check if current user has raised hand
      if (user) {
        const userHand = formattedData.find(h => h.user_id === user.id);
        setIsRaised(!!userHand);
      }
    } catch (err) {
      console.error('Error fetching raised hands:', err);
    }
  }, [webinarId, user]);

  const raiseHand = useCallback(async () => {
    if (!user) {
      toast.error('Please login to participate');
      return;
    }

    try {
      // Check if already raised
      if (isRaised) {
        toast.info('Your hand is already raised');
        return;
      }

      const { error } = await supabase
        .from('webinar_raised_hands')
        .insert({
          webinar_id: webinarId,
          user_id: user.id,
          is_raised: true,
          raised_at: new Date().toISOString(),
        });

      if (error) throw error;

      setIsRaised(true);
      await fetchRaisedHands();
      toast.success('Hand raised! The host will see you want to speak.');
    } catch (err) {
      console.error('Error raising hand:', err);
      toast.error('Failed to raise hand');
    }
  }, [user, webinarId, isRaised, fetchRaisedHands]);

  const lowerHand = useCallback(async () => {
    if (!user) return;

    try {
      await supabase
        .from('webinar_raised_hands')
        .update({
          is_raised: false,
          acknowledged_at: new Date().toISOString(),
        })
        .eq('webinar_id', webinarId)
        .eq('user_id', user.id)
        .is('acknowledged_at', null);

      setIsRaised(false);
      await fetchRaisedHands();
    } catch (err) {
      console.error('Error lowering hand:', err);
    }
  }, [user, webinarId, fetchRaisedHands]);

  const acknowledgeHand = useCallback(async (handId: string) => {
    try {
      await supabase
        .from('webinar_raised_hands')
        .update({
          acknowledged_at: new Date().toISOString(),
        })
        .eq('id', handId);

      await fetchRaisedHands();
    } catch (err) {
      console.error('Error acknowledging hand:', err);
    }
  }, [fetchRaisedHands]);

  useEffect(() => {
    fetchRaisedHands();

    const subscription = supabase
      .channel(`webinar_hands:${webinarId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'webinar_raised_hands',
          filter: `webinar_id=eq.${webinarId}`,
        },
        () => {
          fetchRaisedHands();
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, [webinarId, fetchRaisedHands]);

  return {
    raisedHands,
    isRaised,
    raiseHand,
    lowerHand,
    acknowledgeHand,
  };
}
