import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { toast } from 'react-hot-toast';

export interface RubricCriteria {
  id: string;
  name: string;
  description: string;
  maxPoints: number;
}

export interface Rubric {
  id: string;
  assignmentId: string;
  name: string;
  criteria: RubricCriteria[];
  totalPoints: number;
}

export interface RubricGrade {
  criteriaId: string;
  points: number;
  feedback: string;
}

export function useRubricGrading(assignmentId?: string) {
  const [rubrics, setRubrics] = useState<Rubric[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchRubrics = useCallback(async () => {
    if (!assignmentId) return;

    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('rubrics')
        .select('*')
        .eq('assignment_id', assignmentId);

      if (error) throw error;

      const formatted = (data || []).map((r: any) => ({
        id: r.id,
        assignmentId: r.assignment_id,
        name: r.name,
        criteria: r.criteria || [],
        totalPoints: (r.criteria || []).reduce((sum: number, c: any) => sum + c.maxPoints, 0),
      }));

      setRubrics(formatted);
    } catch (err) {
      console.error('Error fetching rubrics:', err);
    } finally {
      setIsLoading(false);
    }
  }, [assignmentId]);

  const createRubric = useCallback(async (name: string, criteria: RubricCriteria[]) => {
    if (!assignmentId) return;

    try {
      const { error } = await supabase
        .from('rubrics')
        .insert({
          assignment_id: assignmentId,
          name,
          criteria,
        });

      if (error) throw error;

      await fetchRubrics();
      toast.success('Rubric created');
    } catch (err) {
      console.error('Error creating rubric:', err);
      toast.error('Failed to create rubric');
    }
  }, [assignmentId, fetchRubrics]);

  const gradeWithRubric = useCallback(async (
    submissionId: string,
    grades: RubricGrade[],
    overallFeedback: string
  ) => {
    try {
      const totalPoints = grades.reduce((sum, g) => sum + g.points, 0);
      const maxPoints = rubrics[0]?.totalPoints || 100;
      const percentage = Math.round((totalPoints / maxPoints) * 100);

      // Save detailed rubric grades
      await supabase.from('rubric_grades').insert(
        grades.map(g => ({
          submission_id: submissionId,
          criteria_id: g.criteriaId,
          points: g.points,
          feedback: g.feedback,
        }))
      );

      // Update submission
      await supabase
        .from('assignment_submissions')
        .update({
          grade: percentage,
          feedback: overallFeedback,
          status: 'graded',
          graded_at: new Date().toISOString(),
        })
        .eq('id', submissionId);

      toast.success('Graded with rubric');
    } catch (err) {
      console.error('Error grading:', err);
      toast.error('Failed to grade');
    }
  }, [rubrics]);

  useEffect(() => {
    fetchRubrics();
  }, [fetchRubrics]);

  return {
    rubrics,
    isLoading,
    createRubric,
    gradeWithRubric,
    refresh: fetchRubrics,
  };
}
