import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../stores/authStore';
import { toast } from 'react-hot-toast';

export interface QuizAttempt {
  id: string;
  user_id: string;
  quiz_id: string;
  started_at: string;
  completed_at: string | null;
  time_limit_seconds: number;
  time_remaining_seconds: number;
  answers: Record<string, string>;
  score: number | null;
  is_completed: boolean;
}

export function useQuizTimer(quizId: string, timeLimitMinutes?: number) {
  const { user } = useAuthStore();
  const [attempt, setAttempt] = useState<QuizAttempt | null>(null);
  const [timeRemaining, setTimeRemaining] = useState<number>(0);
  const [isActive, setIsActive] = useState(false);

  const startAttempt = useCallback(async () => {
    if (!user || !timeLimitMinutes) return;

    try {
      const timeLimitSeconds = timeLimitMinutes * 60;

      const { data, error } = await supabase
        .from('quiz_attempts')
        .insert({
          user_id: user.id,
          quiz_id: quizId,
          started_at: new Date().toISOString(),
          time_limit_seconds: timeLimitSeconds,
          time_remaining_seconds: timeLimitSeconds,
          answers: {},
          is_completed: false,
        })
        .select('id, quiz_id, user_id, started_at, time_limit_seconds, time_remaining_seconds, answers, is_completed, completed_at, score')
        .single();

      if (error) throw error;

      setAttempt(data);
      setTimeRemaining(timeLimitSeconds);
      setIsActive(true);
    } catch (err) {
      console.error('Error starting quiz:', err);
      toast.error('Failed to start quiz');
    }
  }, [user, quizId, timeLimitMinutes]);

  const submitAttempt = useCallback(async (answers: Record<string, string>) => {
    if (!attempt) return;

    try {
      const { data: quiz } = await supabase
        .from('quizzes')
        .select('questions')
        .eq('id', quizId)
        .single();

      // Calculate score
      let correctCount = 0;
      const questions = quiz?.questions || [];

      questions.forEach((q: any) => {
        if (answers[q.id] === q.correct_answer) {
          correctCount++;
        }
      });

      const score = Math.round((correctCount / questions.length) * 100);

      await supabase
        .from('quiz_attempts')
        .update({
          completed_at: new Date().toISOString(),
          answers,
          score,
          is_completed: true,
          time_remaining_seconds: timeRemaining,
        })
        .eq('id', attempt.id);

      setIsActive(false);
      toast.success(`Quiz submitted! Score: ${score}%`);
    } catch (err) {
      console.error('Error submitting quiz:', err);
      toast.error('Failed to submit quiz');
    }
  }, [attempt, quizId, timeRemaining]);

  // Timer countdown
  useEffect(() => {
    if (!isActive || timeRemaining <= 0) return;

    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        const newValue = prev - 1;
        if (newValue <= 0) {
          // Auto-submit when time runs out
          submitAttempt(attempt?.answers || {});
          return 0;
        }
        return newValue;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, timeRemaining, attempt, submitAttempt]);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return {
    attempt,
    timeRemaining,
    formattedTime: formatTime(timeRemaining),
    isActive,
    progress: attempt?.time_limit_seconds
      ? Math.round((timeRemaining / attempt.time_limit_seconds) * 100)
      : 100,
    startAttempt,
    submitAttempt,
  };
}
