import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';

export interface SpaceAnalytics {
  spaceId: string;
  spaceName: string;
  totalPosts: number;
  totalComments: number;
  totalLikes: number;
  totalMembers: number;
  activeMembers: number;
  postsTrend: { date: string; count: number }[];
  topContributors: {
    userId: string;
    name: string;
    posts: number;
    comments: number;
    likes: number;
  }[];
  engagementRate: number;
}

export function useSpaceAnalytics(spaceId?: string) {
  const [analytics, setAnalytics] = useState<SpaceAnalytics | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchAnalytics = useCallback(async () => {
    if (!spaceId) return;

    setIsLoading(true);
    try {
      // Get space info
      const { data: space } = await supabase
        .from('community_spaces')
        .select('name')
        .eq('id', spaceId)
        .single();

      // Get posts count
      const { data: posts, error: postsError } = await supabase
        .from('community_posts')
        .select('id, user_id, created_at')
        .eq('space_id', spaceId)
        .eq('is_hidden', false);

      if (postsError) throw postsError;

      // Get comments count
      const { data: comments } = await supabase
        .from('community_comments')
        .select('id, user_id, post_id')
        .in('post_id', posts?.map(p => p.id) || []);

      // Get likes count
      const { data: likes } = await supabase
        .from('community_likes')
        .select('id')
        .in('post_id', posts?.map(p => p.id) || []);

      // Get members count
      const { data: members } = await supabase
        .from('community_space_members')
        .select('user_id, last_active_at')
        .eq('space_id', spaceId);

      // Calculate posts trend (last 30 days)
      const last30Days = Array.from({ length: 30 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - (29 - i));
        return d.toISOString().split('T')[0];
      });

      const postsTrend = last30Days.map(date => ({
        date,
        count: posts?.filter(p => p.created_at?.startsWith(date)).length || 0,
      }));

      // Calculate top contributors
      const contributorStats: Record<string, { posts: number; comments: number; likes: number }> = {};

      posts?.forEach(p => {
        if (!contributorStats[p.user_id]) contributorStats[p.user_id] = { posts: 0, comments: 0, likes: 0 };
        contributorStats[p.user_id].posts++;
      });

      comments?.forEach(c => {
        if (!contributorStats[c.user_id]) contributorStats[c.user_id] = { posts: 0, comments: 0, likes: 0 };
        contributorStats[c.user_id].comments++;
      });

      // Sort by total activity
      const topContributors = Object.entries(contributorStats)
        .sort((a, b) => (b[1].posts + b[1].comments) - (a[1].posts + a[1].comments))
        .slice(0, 5)
        .map(([userId, stats]) => ({
          userId,
          name: 'User', // Would fetch actual names
          ...stats,
        }));

      // Calculate active members (active in last 7 days)
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

      const activeMembers = members?.filter(m =>
        m.last_active_at && new Date(m.last_active_at) > sevenDaysAgo
      ).length || 0;

      // Engagement rate
      const engagementRate = posts?.length
        ? Math.round(((comments?.length || 0) + (likes?.length || 0)) / posts.length * 100)
        : 0;

      setAnalytics({
        spaceId,
        spaceName: space?.name || '',
        totalPosts: posts?.length || 0,
        totalComments: comments?.length || 0,
        totalLikes: likes?.length || 0,
        totalMembers: members?.length || 0,
        activeMembers,
        postsTrend,
        topContributors,
        engagementRate,
      });
    } catch (err) {
      console.error('Error fetching space analytics:', err);
    } finally {
      setIsLoading(false);
    }
  }, [spaceId]);

  useEffect(() => {
    fetchAnalytics();
  }, [fetchAnalytics]);

  return {
    analytics,
    isLoading,
    refresh: fetchAnalytics,
  };
}
