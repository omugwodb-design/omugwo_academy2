import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { toast } from 'react-hot-toast';

export interface WebinarAnalytics {
  webinarId: string;
  webinarTitle: string;
  totalRegistrations: number;
  totalAttendees: number;
  attendanceRate: number;
  avgWatchTime: number;
  chatMessagesCount: number;
  pollParticipation: {
    pollId: string;
    question: string;
    totalVotes: number;
    participationRate: number;
  }[];
  engagementTimeline: {
    timestamp: string;
    viewers: number;
    chatMessages: number;
  }[];
  registrationTrend: {
    date: string;
    count: number;
  }[];
  topEngagedUsers: {
    userId: string;
    name: string;
    chatMessages: number;
    pollsAnswered: number;
    watchTime: number;
  }[];
  dropOffPoints: {
    timestamp: string;
    viewers: number;
    dropOff: number;
  }[];
}

export function useWebinarAnalytics(webinarId?: string) {
  const [analytics, setAnalytics] = useState<WebinarAnalytics | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchAnalytics = useCallback(async () => {
    if (!webinarId) return;

    setIsLoading(true);
    try {
      // Fetch webinar info
      const { data: webinarData, error: webinarError } = await supabase
        .from('webinars')
        .select('title')
        .eq('id', webinarId)
        .single();

      if (webinarError) throw webinarError;

      // Fetch registrations
      const { data: registrations, error: regError } = await supabase
        .from('webinar_registrations')
        .select('user_id, attended, created_at')
        .eq('webinar_id', webinarId);

      if (regError) throw regError;

      // Fetch chat messages
      const { data: chatData, error: chatError } = await supabase
        .from('webinar_chat')
        .select('user_id, created_at')
        .eq('webinar_id', webinarId);

      if (chatError) throw chatError;

      // Fetch polls
      const { data: polls, error: pollError } = await supabase
        .from('webinar_polls')
        .select('id, question')
        .eq('webinar_id', webinarId);

      if (pollError) throw pollError;

      // Fetch poll votes
      const pollIds = polls?.map(p => p.id) || [];
      let pollVotes: any[] = [];
      if (pollIds.length > 0) {
        const { data: votes, error: votesError } = await supabase
          .from('webinar_poll_votes')
          .select('poll_id, user_id')
          .in('poll_id', pollIds);
        if (!votesError) pollVotes = votes || [];
      }

      // Calculate metrics
      const totalRegistrations = registrations?.length || 0;
      const totalAttendees = registrations?.filter(r => r.attended).length || 0;
      const attendanceRate = totalRegistrations > 0 
        ? (totalAttendees / totalRegistrations) * 100 
        : 0;

      // Registration trend (last 14 days before webinar)
      const last14Days = Array.from({ length: 14 }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - (13 - i));
        return date.toISOString().split('T')[0];
      });

      const registrationTrend = last14Days.map(date => ({
        date,
        count: registrations?.filter(r => r.created_at?.startsWith(date)).length || 0,
      }));

      // Poll participation
      const pollParticipation = polls?.map(poll => {
        const votes = pollVotes.filter(v => v.poll_id === poll.id);
        const uniqueVoters = new Set(votes.map(v => v.user_id)).size;
        const participationRate = totalAttendees > 0 
          ? (uniqueVoters / totalAttendees) * 100 
          : 0;

        return {
          pollId: poll.id,
          question: poll.question,
          totalVotes: votes.length,
          participationRate: Math.round(participationRate * 10) / 10,
        };
      }) || [];

      // Chat engagement by user
      const userEngagement: Record<string, { chat: number; polls: number }> = {};
      chatData?.forEach(msg => {
        if (!userEngagement[msg.user_id]) userEngagement[msg.user_id] = { chat: 0, polls: 0 };
        userEngagement[msg.user_id].chat++;
      });
      pollVotes?.forEach(vote => {
        if (!userEngagement[vote.user_id]) userEngagement[vote.user_id] = { chat: 0, polls: 0 };
        userEngagement[vote.user_id].polls++;
      });

      // Mock top engaged users (would need user data from separate query)
      const topEngagedUsers = Object.entries(userEngagement)
        .sort((a, b) => (b[1].chat + b[1].polls) - (a[1].chat + a[1].polls))
        .slice(0, 5)
        .map(([userId, data]) => ({
          userId,
          name: 'User', // Would fetch actual names
          chatMessages: data.chat,
          pollsAnswered: data.polls,
          watchTime: 0,
        }));

      setAnalytics({
        webinarId,
        webinarTitle: webinarData.title,
        totalRegistrations,
        totalAttendees,
        attendanceRate: Math.round(attendanceRate * 10) / 10,
        avgWatchTime: 0, // Would need attendance tracking
        chatMessagesCount: chatData?.length || 0,
        pollParticipation,
        engagementTimeline: [], // Would need minute-by-minute data
        registrationTrend,
        topEngagedUsers,
        dropOffPoints: [], // Would need join/leave tracking
      });
    } catch (err) {
      console.error('Error fetching webinar analytics:', err);
      toast.error('Failed to load webinar analytics');
    } finally {
      setIsLoading(false);
    }
  }, [webinarId]);

  useEffect(() => {
    fetchAnalytics();
  }, [fetchAnalytics]);

  return {
    analytics,
    isLoading,
    refresh: fetchAnalytics,
  };
}
