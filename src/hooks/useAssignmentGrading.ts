import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../stores/authStore';
import { toast } from 'react-hot-toast';

export interface GradedSubmission {
  id: string;
  assignment_id: string;
  user_id: string;
  content: string;
  file_urls: string[];
  grade: number | null;
  feedback: string | null;
  status: 'submitted' | 'graded' | 'returned';
  submitted_at: string;
  graded_at: string | null;
  graded_by: string | null;
  user?: {
    full_name: string;
    email: string;
    avatar_url: string;
  };
  assignment?: {
    title: string;
    max_points: number;
  };
}

export function useAssignmentGrading(assignmentId?: string) {
  const { user } = useAuthStore();
  const [submissions, setSubmissions] = useState<GradedSubmission[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [stats, setStats] = useState({
    total: 0,
    graded: 0,
    pending: 0,
    average: 0,
  });

  // Fetch submissions for an assignment
  const fetchSubmissions = useCallback(async () => {
    if (!assignmentId) return;

    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('assignment_submissions')
        .select(`
          *,
          user:user_id (full_name, email, avatar_url),
          assignment:assignment_id (title, max_points)
        `)
        .eq('assignment_id', assignmentId)
        .order('submitted_at', { ascending: false });

      if (error) throw error;

      // Format data - Supabase returns arrays for joined relations
      const formattedData = (data || []).map(item => ({
        ...item,
        user: item.user?.[0] || null,
        assignment: item.assignment?.[0] || null,
      }));

      setSubmissions(formattedData);

      // Calculate stats
      const graded = formattedData.filter(s => s.status === 'graded').length;
      const totalGrade = formattedData
        .filter(s => s.grade !== null)
        .reduce((sum, s) => sum + (s.grade || 0), 0);
      
      setStats({
        total: formattedData.length,
        graded,
        pending: formattedData.filter(s => s.status === 'submitted').length,
        average: graded > 0 ? Math.round((totalGrade / graded) * 10) / 10 : 0,
      });
    } catch (err) {
      console.error('Error fetching submissions:', err);
      toast.error('Failed to load submissions');
    } finally {
      setIsLoading(false);
    }
  }, [assignmentId]);

  // Grade a submission
  const gradeSubmission = useCallback(async (
    submissionId: string,
    grade: number,
    feedback: string
  ) => {
    if (!user) {
      toast.error('Please login to grade');
      return;
    }

    try {
      const { error } = await supabase
        .from('assignment_submissions')
        .update({
          grade,
          feedback,
          status: 'graded',
          graded_at: new Date().toISOString(),
          graded_by: user.id,
        })
        .eq('id', submissionId);

      if (error) throw error;

      // Create notification for student
      const submission = submissions.find(s => s.id === submissionId);
      if (submission) {
        await supabase.from('notifications').insert({
          user_id: submission.user_id,
          type: 'assignment_graded',
          title: 'Assignment Graded',
          message: `Your submission for "${submission.assignment?.title}" has been graded.`,
          data: {
            assignment_id: assignmentId,
            submission_id: submissionId,
            grade,
          },
        });
      }

      await fetchSubmissions();
      toast.success('Submission graded successfully');
    } catch (err) {
      console.error('Error grading submission:', err);
      toast.error('Failed to grade submission');
    }
  }, [user, assignmentId, submissions, fetchSubmissions]);

  // Return submission for revision
  const returnSubmission = useCallback(async (
    submissionId: string,
    feedback: string
  ) => {
    try {
      const { error } = await supabase
        .from('assignment_submissions')
        .update({
          feedback,
          status: 'returned',
          graded_at: new Date().toISOString(),
        })
        .eq('id', submissionId);

      if (error) throw error;

      await fetchSubmissions();
      toast.success('Submission returned for revision');
    } catch (err) {
      console.error('Error returning submission:', err);
      toast.error('Failed to return submission');
    }
  }, [fetchSubmissions]);

  useEffect(() => {
    fetchSubmissions();
  }, [fetchSubmissions]);

  return {
    submissions,
    stats,
    isLoading,
    gradeSubmission,
    returnSubmission,
    refresh: fetchSubmissions,
  };
}
