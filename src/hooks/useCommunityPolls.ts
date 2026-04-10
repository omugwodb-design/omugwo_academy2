import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../stores/authStore';
import { toast } from 'react-hot-toast';

export interface CommunityPoll {
  id: string;
  post_id: string;
  question: string;
  options: {
    id: string;
    text: string;
    votes: number;
  }[];
  total_votes: number;
  is_multiple_choice: boolean;
  ends_at: string | null;
  has_voted: boolean;
  user_votes?: string[];
}

export function useCommunityPolls(postId?: string) {
  const { user } = useAuthStore();
  const [polls, setPolls] = useState<CommunityPoll[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchPolls = useCallback(async () => {
    if (!postId) return;

    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('community_polls')
        .select(`
          *,
          options:community_poll_options(*),
          votes:community_poll_votes(user_id, option_id)
        `)
        .eq('post_id', postId);

      if (error) throw error;

      const formattedPolls = (data || []).map(poll => {
        const userVotes = poll.votes
          ?.filter((v: any) => v.user_id === user?.id)
          .map((v: any) => v.option_id) || [];

        return {
          ...poll,
          has_voted: userVotes.length > 0,
          user_votes: userVotes,
          options: poll.options?.map((opt: any) => ({
            id: opt.id,
            text: opt.text,
            votes: opt.votes_count || 0,
          })) || [],
          total_votes: poll.options?.reduce((sum: number, opt: any) => sum + (opt.votes_count || 0), 0) || 0,
        };
      });

      setPolls(formattedPolls);
    } catch (err) {
      console.error('Error fetching polls:', err);
    } finally {
      setIsLoading(false);
    }
  }, [postId, user]);

  const createPoll = useCallback(async (
    question: string,
    options: string[],
    isMultipleChoice: boolean = false,
    endsAt?: Date
  ): Promise<string | null> => {
    if (!user || !postId) return null;

    try {
      // Create poll
      const { data: poll, error: pollError } = await supabase
        .from('community_polls')
        .insert({
          post_id: postId,
          question,
          is_multiple_choice: isMultipleChoice,
          ends_at: endsAt?.toISOString() || null,
          created_by: user.id,
        })
        .select('id, post_id, question, is_multiple_choice, ends_at, created_by, created_at')
        .single();

      if (pollError) throw pollError;

      // Create options
      const { error: optionsError } = await supabase
        .from('community_poll_options')
        .insert(
          options.map(text => ({
            poll_id: poll.id,
            text,
            votes_count: 0,
          }))
        );

      if (optionsError) throw optionsError;

      await fetchPolls();
      toast.success('Poll created');
      return poll.id;
    } catch (err) {
      console.error('Error creating poll:', err);
      toast.error('Failed to create poll');
      return null;
    }
  }, [user, postId, fetchPolls]);

  const vote = useCallback(async (pollId: string, optionIds: string[]) => {
    if (!user) {
      toast.error('Please login to vote');
      return;
    }

    try {
      // Check if already voted
      const poll = polls.find(p => p.id === pollId);
      if (poll?.has_voted && !poll.is_multiple_choice) {
        toast.error('You have already voted');
        return;
      }

      // Insert votes
      const { error } = await supabase
        .from('community_poll_votes')
        .insert(
          optionIds.map(optionId => ({
            poll_id: pollId,
            option_id: optionId,
            user_id: user.id,
          }))
        );

      if (error) throw error;

      // Update vote counts
      for (const optionId of optionIds) {
        await supabase.rpc('increment_poll_votes', { option_id: optionId });
      }

      await fetchPolls();
      toast.success('Vote recorded');
    } catch (err) {
      console.error('Error voting:', err);
      toast.error('Failed to vote');
    }
  }, [user, polls, fetchPolls]);

  useEffect(() => {
    fetchPolls();
  }, [fetchPolls]);

  return {
    polls,
    isLoading,
    createPoll,
    vote,
    refresh: fetchPolls,
  };
}
