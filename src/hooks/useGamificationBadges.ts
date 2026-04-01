import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../stores/authStore';
import { toast } from 'react-hot-toast';

export interface GamificationBadge {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  criteriaType: 'points' | 'posts' | 'comments' | 'course_completion' | 'webinar_attendance' | 'streak';
  criteriaValue: number;
  isEarned: boolean;
  earnedAt?: string;
  progress: number;
}

export function useGamificationBadges(userId?: string) {
  const { user } = useAuthStore();
  const targetUserId = userId || user?.id;
  const [badges, setBadges] = useState<GamificationBadge[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchBadges = useCallback(async () => {
    if (!targetUserId) return;

    setIsLoading(true);
    try {
      // Fetch all available badges
      const { data: allBadges, error: badgesError } = await supabase
        .from('badges')
        .select('*');

      if (badgesError) throw badgesError;

      // Fetch user's earned badges
      const { data: earnedBadges, error: earnedError } = await supabase
        .from('user_badges')
        .select('badge_id, earned_at')
        .eq('user_id', targetUserId);

      if (earnedError) throw earnedError;

      const earnedMap = new Map((earnedBadges || []).map(eb => [eb.badge_id, eb.earned_at]));

      // Fetch user stats for progress calculation
      const { data: userPoints } = await supabase
        .from('user_points')
        .select('points, source')
        .eq('user_id', targetUserId);

      const stats = {
        totalPoints: 0,
        posts: 0,
        comments: 0,
        courseCompletions: 0,
        webinarAttendance: 0,
        currentStreak: 0,
      };

      (userPoints || []).forEach((point: any) => {
        stats.totalPoints += point.points;
        if (point.source === 'post') stats.posts += point.points / 10;
        if (point.source === 'comment') stats.comments += point.points / 5;
        if (point.source === 'course_completion') stats.courseCompletions++;
        if (point.source === 'webinar') stats.webinarAttendance += point.points / 20;
      });

      // Fetch streak
      const { data: streakData } = await supabase
        .from('user_streaks')
        .select('current_streak')
        .eq('user_id', targetUserId)
        .single();

      stats.currentStreak = streakData?.current_streak || 0;

      // Calculate progress for each badge
      const badgesWithProgress: GamificationBadge[] = (allBadges || []).map((badge: any) => {
        let progress = 0;
        let isEarned = earnedMap.has(badge.id);

        switch (badge.criteria_type) {
          case 'points':
            progress = Math.min(stats.totalPoints / badge.criteria_value, 1);
            break;
          case 'posts':
            progress = Math.min(stats.posts / badge.criteria_value, 1);
            break;
          case 'comments':
            progress = Math.min(stats.comments / badge.criteria_value, 1);
            break;
          case 'course_completion':
            progress = Math.min(stats.courseCompletions / badge.criteria_value, 1);
            break;
          case 'webinar_attendance':
            progress = Math.min(stats.webinarAttendance / badge.criteria_value, 1);
            break;
          case 'streak':
            progress = Math.min(stats.currentStreak / badge.criteria_value, 1);
            break;
        }

        return {
          id: badge.id,
          name: badge.name,
          description: badge.description,
          icon: badge.icon,
          color: badge.color,
          criteriaType: badge.criteria_type,
          criteriaValue: badge.criteria_value,
          isEarned,
          earnedAt: earnedMap.get(badge.id),
          progress: Math.round(progress * 100),
        };
      });

      setBadges(badgesWithProgress);
    } catch (err) {
      console.error('Error fetching badges:', err);
    } finally {
      setIsLoading(false);
    }
  }, [targetUserId]);

  // Award badge to user
  const awardBadge = useCallback(async (badgeId: string) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('user_badges')
        .insert({
          user_id: user.id,
          badge_id: badgeId,
          earned_at: new Date().toISOString(),
        });

      if (error) throw error;

      toast.success('New badge earned!');
      await fetchBadges();
    } catch (err) {
      console.error('Error awarding badge:', err);
    }
  }, [user, fetchBadges]);

  useEffect(() => {
    fetchBadges();
  }, [fetchBadges]);

  return {
    badges,
    isLoading,
    earnedBadges: badges.filter(b => b.isEarned),
    inProgressBadges: badges.filter(b => !b.isEarned && b.progress > 0),
    lockedBadges: badges.filter(b => !b.isEarned && b.progress === 0),
    refresh: fetchBadges,
  };
}
