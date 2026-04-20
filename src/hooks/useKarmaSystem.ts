import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../stores/authStore';

export interface KarmaPoints {
  userId: string;
  totalPoints: number;
  level: number;
  badges: Badge[];
  breakdown: {
    posts: number;
    comments: number;
    likes: number;
    webinarAttendance: number;
    courseCompletion: number;
  };
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  earnedAt: string;
}

const LEVELS = [
  { level: 1, minPoints: 0, name: 'Newcomer' },
  { level: 2, minPoints: 100, name: 'Contributor' },
  { level: 3, minPoints: 500, name: 'Regular' },
  { level: 4, minPoints: 1000, name: 'Expert' },
  { level: 5, minPoints: 2500, name: 'Master' },
  { level: 6, minPoints: 5000, name: 'Legend' },
];

export function useKarmaSystem(userId?: string) {
  const { user } = useAuthStore();
  const targetUserId = userId || user?.id;
  const [karma, setKarma] = useState<KarmaPoints | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const calculateLevel = (points: number): number => {
    for (let i = LEVELS.length - 1; i >= 0; i--) {
      if (points >= LEVELS[i].minPoints) {
        return LEVELS[i].level;
      }
    }
    return 1;
  };

  const fetchKarma = useCallback(async () => {
    if (!targetUserId) return;

    setIsLoading(true);
    try {
      // Fetch user points summary
      const { data: summary } = await supabase
        .from('user_points')
        .select('total_points, level')
        .eq('user_id', targetUserId)
        .maybeSingle();

      // Fetch points history for breakdown
      const { data: history } = await supabase
        .from('point_history')
        .select('points, reason')
        .eq('user_id', targetUserId);

      // Calculate breakdown
      const breakdown = {
        posts: 0,
        comments: 0,
        likes: 0,
        webinarAttendance: 0,
        courseCompletion: 0,
      };

      (history || []).forEach((item: any) => {
        switch (item.reason) {
          case 'post':
            breakdown.posts += item.points;
            break;
          case 'comment':
            breakdown.comments += item.points;
            break;
          case 'like':
            breakdown.likes += item.points;
            break;
          case 'webinar':
            breakdown.webinarAttendance += item.points;
            break;
          case 'course_completion':
            breakdown.courseCompletion += item.points;
            break;
          case 'lesson_completion':
            // Add lesson completion to course progress or just track it
            breakdown.courseCompletion += item.points;
            break;
        }
      });

      const totalPoints = summary?.total_points || 0;
      const level = calculateLevel(totalPoints);

      // Fetch badges
      const { data: userBadges, error: badgesError } = await supabase
        .from('user_badges')
        .select(`
          earned_at,
          badge:badge_id (*)
        `)
        .eq('user_id', targetUserId);

      const badges: Badge[] = (userBadges || []).map((ub: any) => ({
        id: ub.badge.id,
        name: ub.badge.name,
        description: ub.badge.description,
        icon: ub.badge.icon,
        color: ub.badge.color,
        earnedAt: ub.earned_at,
      }));

      setKarma({
        userId: targetUserId,
        totalPoints,
        level,
        badges,
        breakdown,
      });
    } catch (err) {
      console.error('Error fetching karma:', err);
    } finally {
      setIsLoading(false);
    }
  }, [targetUserId]);

  // Award points to user
  const awardPoints = useCallback(async (
    points: number,
    reason: string,
    sourceId?: string
  ) => {
    if (!user) return;

    try {
      await supabase.from('point_history').insert({
        user_id: user.id,
        points,
        reason,
        source_id: sourceId,
      });

      // Check for new badges
      await checkAndAwardBadges();
    } catch (err) {
      console.error('Error awarding points:', err);
    }
  }, [user]);

  // Check and award badges based on achievements
  const checkAndAwardBadges = useCallback(async () => {
    if (!user) return;

    try {
      // Get all badges user doesn't have yet
      const { data: existingBadges } = await supabase
        .from('user_badges')
        .select('badge_id')
        .eq('user_id', user.id);

      const existingBadgeIds = new Set((existingBadges || []).map(b => b.badge_id));

      // Get all available badges
      const { data: allBadges } = await supabase
        .from('badges')
        .select('*');

      const newBadges = (allBadges || []).filter(b => !existingBadgeIds.has(b.id));

      // Check criteria for each badge
      for (const badge of newBadges) {
        let shouldAward = false;

        switch (badge.criteria_type) {
          case 'points':
            if (karma && karma.totalPoints >= badge.criteria_value) {
              shouldAward = true;
            }
            break;
          case 'posts':
            // Would need to query post count
            break;
          case 'comments':
            // Would need to query comment count
            break;
          case 'course_completion':
            // Would need to query completed courses
            break;
        }

        if (shouldAward) {
          await supabase.from('user_badges').insert({
            user_id: user.id,
            badge_id: badge.id,
            earned_at: new Date().toISOString(),
          });
        }
      }

      await fetchKarma();
    } catch (err) {
      console.error('Error checking badges:', err);
    }
  }, [user, karma, fetchKarma]);

  useEffect(() => {
    fetchKarma();
  }, [fetchKarma]);

  return {
    karma,
    isLoading,
    awardPoints,
    refresh: fetchKarma,
    getLevelName: (level: number) => LEVELS.find(l => l.level === level)?.name || 'Unknown',
    getNextLevelPoints: (currentPoints: number) => {
      const currentLevel = calculateLevel(currentPoints);
      const nextLevel = LEVELS.find(l => l.level === currentLevel + 1);
      return nextLevel ? nextLevel.minPoints - currentPoints : 0;
    },
  };
}
