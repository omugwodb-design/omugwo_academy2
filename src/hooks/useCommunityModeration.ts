import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { toast } from 'react-hot-toast';

export interface ReportedContent {
  id: string;
  contentType: 'post' | 'comment';
  contentId: string;
  reportedBy: string;
  reporterName: string;
  reason: string;
  status: 'pending' | 'reviewed' | 'resolved';
  createdAt: string;
  contentPreview: string;
}

export function useCommunityModeration() {
  const [reports, setReports] = useState<ReportedContent[]>([]);
  const [pendingPosts, setPendingPosts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchReports = useCallback(async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('content_reports')
        .select(`
          *,
          reporter:reported_by (full_name)
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;

      const formatted = (data || []).map((r: any) => ({
        id: r.id,
        contentType: r.content_type,
        contentId: r.content_id,
        reportedBy: r.reported_by,
        reporterName: r.reporter?.[0]?.full_name || 'Unknown',
        reason: r.reason,
        status: r.status,
        createdAt: r.created_at,
        contentPreview: r.content_preview || '',
      }));

      setReports(formatted);
    } catch (err) {
      console.error('Error fetching reports:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchPendingPosts = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('community_posts')
        .select(`
          *,
          author:user_id (full_name, avatar_url)
        `)
        .eq('is_approved', false)
        .eq('is_hidden', false)
        .order('created_at', { ascending: false });

      if (error) throw error;

      setPendingPosts(data || []);
    } catch (err) {
      console.error('Error fetching pending posts:', err);
    }
  }, []);

  const approvePost = useCallback(async (postId: string) => {
    try {
      await supabase
        .from('community_posts')
        .update({ is_approved: true })
        .eq('id', postId);

      await fetchPendingPosts();
      toast.success('Post approved');
    } catch (err) {
      console.error('Error approving post:', err);
      toast.error('Failed to approve');
    }
  }, [fetchPendingPosts]);

  const hidePost = useCallback(async (postId: string) => {
    try {
      await supabase
        .from('community_posts')
        .update({ is_hidden: true })
        .eq('id', postId);

      await fetchPendingPosts();
      toast.success('Post hidden');
    } catch (err) {
      console.error('Error hiding post:', err);
      toast.error('Failed to hide');
    }
  }, [fetchPendingPosts]);

  const resolveReport = useCallback(async (reportId: string, action: 'approve' | 'hide' | 'dismiss') => {
    try {
      const report = reports.find(r => r.id === reportId);
      if (!report) return;

      if (action === 'hide') {
        if (report.contentType === 'post') {
          await hidePost(report.contentId);
        }
      }

      await supabase
        .from('content_reports')
        .update({
          status: 'resolved',
          resolved_action: action,
          resolved_at: new Date().toISOString(),
        })
        .eq('id', reportId);

      await fetchReports();
      toast.success('Report resolved');
    } catch (err) {
      console.error('Error resolving report:', err);
    }
  }, [reports, hidePost, fetchReports]);

  const reportContent = useCallback(async (
    contentType: 'post' | 'comment',
    contentId: string,
    reason: string
  ) => {
    try {
      await supabase.from('content_reports').insert({
        content_type: contentType,
        content_id: contentId,
        reason,
        status: 'pending',
      });

      toast.success('Content reported. Moderators will review.');
    } catch (err) {
      console.error('Error reporting:', err);
      toast.error('Failed to report');
    }
  }, []);

  useEffect(() => {
    fetchReports();
    fetchPendingPosts();
  }, [fetchReports, fetchPendingPosts]);

  return {
    reports,
    pendingPosts,
    isLoading,
    approvePost,
    hidePost,
    resolveReport,
    reportContent,
    refresh: () => {
      fetchReports();
      fetchPendingPosts();
    },
  };
}
