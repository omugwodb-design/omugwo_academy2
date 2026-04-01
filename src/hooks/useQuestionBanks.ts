import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../stores/authStore';

export interface QuestionBank {
  id: string;
  name: string;
  description: string;
  questions: any[];
  totalQuestions: number;
}

export interface RandomizedQuiz {
  id: string;
  quizId: string;
  questionOrder: number[];
  selectedQuestions: any[];
  seed: number;
}

export function useQuestionBanks(courseId?: string) {
  const { user } = useAuthStore();
  const [questionBanks, setQuestionBanks] = useState<QuestionBank[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchQuestionBanks = useCallback(async () => {
    if (!courseId) return;

    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('question_banks')
        .select('*')
        .eq('course_id', courseId);

      if (error) throw error;

      const formatted = (data || []).map((bank: any) => ({
        id: bank.id,
        name: bank.name,
        description: bank.description,
        questions: bank.questions || [],
        totalQuestions: (bank.questions || []).length,
      }));

      setQuestionBanks(formatted);
    } catch (err) {
      console.error('Error fetching question banks:', err);
    } finally {
      setIsLoading(false);
    }
  }, [courseId]);

  const createQuestionBank = useCallback(async (name: string, description: string) => {
    if (!user || !courseId) return;

    try {
      const { error } = await supabase
        .from('question_banks')
        .insert({
          course_id: courseId,
          name,
          description,
          questions: [],
          created_by: user.id,
        });

      if (error) throw error;
      await fetchQuestionBanks();
    } catch (err) {
      console.error('Error creating question bank:', err);
    }
  }, [user, courseId, fetchQuestionBanks]);

  const addQuestionsToBank = useCallback(async (bankId: string, questions: any[]) => {
    try {
      const { data: bank } = await supabase
        .from('question_banks')
        .select('questions')
        .eq('id', bankId)
        .single();

      const updatedQuestions = [...(bank?.questions || []), ...questions];

      await supabase
        .from('question_banks')
        .update({ questions: updatedQuestions })
        .eq('id', bankId);

      await fetchQuestionBanks();
    } catch (err) {
      console.error('Error adding questions:', err);
    }
  }, [fetchQuestionBanks]);

  // Generate randomized quiz from question bank
  const generateRandomizedQuiz = useCallback(async (
    bankId: string,
    questionCount: number,
    randomizeOrder: boolean = true
  ): Promise<RandomizedQuiz | null> => {
    try {
      const { data: bank } = await supabase
        .from('question_banks')
        .select('questions')
        .eq('id', bankId)
        .single();

      if (!bank?.questions?.length) return null;

      // Shuffle and select questions
      const shuffled = [...bank.questions].sort(() => Math.random() - 0.5);
      const selected = shuffled.slice(0, Math.min(questionCount, shuffled.length));

      // Generate random seed for reproducibility
      const seed = Date.now();

      let questionOrder = selected.map((_, idx) => idx);
      if (randomizeOrder) {
        questionOrder = questionOrder.sort(() => Math.random() - 0.5);
      }

      return {
        id: `randomized_${seed}`,
        quizId: bankId,
        questionOrder,
        selectedQuestions: selected,
        seed,
      };
    } catch (err) {
      console.error('Error generating quiz:', err);
      return null;
    }
  }, []);

  useEffect(() => {
    fetchQuestionBanks();
  }, [fetchQuestionBanks]);

  return {
    questionBanks,
    isLoading,
    createQuestionBank,
    addQuestionsToBank,
    generateRandomizedQuiz,
    refresh: fetchQuestionBanks,
  };
}
