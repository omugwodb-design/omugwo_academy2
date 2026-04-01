import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../stores/authStore';
import { toast } from 'react-hot-toast';

export interface WebinarQuestion {
  id: string;
  webinar_id: string;
  user_id: string;
  question: string;
  is_answered: boolean;
  is_pinned: boolean;
  votes: number;
  created_at: string;
  user?: {
    full_name: string;
    avatar_url: string;
  };
  answer?: {
    content: string;
    answered_by: string;
    answered_at: string;
  };
}

export function useWebinarQA(webinarId: string) {
  const { user } = useAuthStore();
  const [questions, setQuestions] = useState<WebinarQuestion[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchQuestions = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('webinar_qa')
        .select(`
          *,
          user:user_id (full_name, avatar_url)
        `)
        .eq('webinar_id', webinarId)
        .order('is_pinned', { ascending: false })
        .order('votes', { ascending: false })
        .order('created_at', { ascending: false });

      if (error) throw error;

      const formattedData = (data || []).map(item => ({
        ...item,
        user: item.user?.[0] || null,
      }));

      setQuestions(formattedData);
    } catch (err) {
      console.error('Error fetching Q&A:', err);
    }
  }, [webinarId]);

  const submitQuestion = useCallback(async (question: string) => {
    if (!user) {
      toast.error('Please login to ask a question');
      return;
    }

    try {
      const { error } = await supabase
        .from('webinar_qa')
        .insert({
          webinar_id: webinarId,
          user_id: user.id,
          question,
          is_answered: false,
          is_pinned: false,
          votes: 0,
        });

      if (error) throw error;

      await fetchQuestions();
      toast.success('Question submitted');
    } catch (err) {
      console.error('Error submitting question:', err);
      toast.error('Failed to submit question');
    }
  }, [user, webinarId, fetchQuestions]);

  const voteQuestion = useCallback(async (questionId: string) => {
    if (!user) {
      toast.error('Please login to vote');
      return;
    }

    try {
      const { error } = await supabase
        .rpc('vote_webinar_question', { question_id: questionId });

      if (error) throw error;

      await fetchQuestions();
    } catch (err) {
      console.error('Error voting:', err);
      toast.error('Failed to vote');
    }
  }, [user, fetchQuestions]);

  const answerQuestion = useCallback(async (
    questionId: string,
    answer: string
  ) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('webinar_qa')
        .update({
          is_answered: true,
          answer: {
            content: answer,
            answered_by: user.id,
            answered_at: new Date().toISOString(),
          },
        })
        .eq('id', questionId);

      if (error) throw error;

      await fetchQuestions();
      toast.success('Question answered');
    } catch (err) {
      console.error('Error answering:', err);
      toast.error('Failed to answer question');
    }
  }, [user, fetchQuestions]);

  const togglePin = useCallback(async (questionId: string, isPinned: boolean) => {
    try {
      const { error } = await supabase
        .from('webinar_qa')
        .update({ is_pinned: !isPinned })
        .eq('id', questionId);

      if (error) throw error;

      await fetchQuestions();
    } catch (err) {
      console.error('Error pinning:', err);
      toast.error('Failed to pin question');
    }
  }, [fetchQuestions]);

  useEffect(() => {
    fetchQuestions();

    const subscription = supabase
      .channel(`webinar_qa:${webinarId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'webinar_qa',
          filter: `webinar_id=eq.${webinarId}`,
        },
        () => {
          fetchQuestions();
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, [webinarId, fetchQuestions]);

  return {
    questions,
    isLoading,
    submitQuestion,
    voteQuestion,
    answerQuestion,
    togglePin,
    refresh: fetchQuestions,
  };
}
