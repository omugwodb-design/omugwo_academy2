import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { toast } from 'react-hot-toast';
import { MessageCircle, Send, MoreVertical, Edit2, Trash2, Clock, User } from 'lucide-react';
import { Button } from './ui/Button';

interface LessonDiscussion {
  id: string;
  lesson_id: string;
  user_id: string;
  parent_id: string | null;
  content: string;
  timestamp_seconds: number | null;
  is_instructor_note: boolean;
  created_at: string;
  updated_at: string;
  user?: {
    id: string;
    first_name: string;
    last_name: string;
    avatar_url: string | null;
  };
}

interface LessonDiscussionsProps {
  lessonId: string;
  userId: string;
  courseId: string;
  isInstructor?: boolean;
  videoRef?: React.RefObject<HTMLVideoElement>;
}

export const LessonDiscussions: React.FC<LessonDiscussionsProps> = ({
  lessonId,
  userId,
  courseId,
  isInstructor = false,
  videoRef,
}) => {
  const [discussions, setDiscussions] = useState<LessonDiscussion[]>([]);
  const [newComment, setNewComment] = useState('');
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [includeTimestamp, setIncludeTimestamp] = useState(false);

  useEffect(() => {
    if (lessonId) {
      loadDiscussions();
      subscribeToDiscussions();
    }
  }, [lessonId]);

  const loadDiscussions = async () => {
    try {
      const { data, error } = await supabase
        .from('lesson_discussions')
        .select(`
          *,
          user:user_id (id, first_name, last_name, avatar_url)
        `)
        .eq('lesson_id', lessonId)
        .order('created_at', { ascending: true });

      if (error) throw error;
      setDiscussions(data || []);
    } catch (err) {
      console.error('Failed to load discussions:', err);
    }
  };

  const subscribeToDiscussions = () => {
    const subscription = supabase
      .channel(`lesson-discussions-${lessonId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'lesson_discussions',
          filter: `lesson_id=eq.${lessonId}`,
        },
        () => {
          loadDiscussions();
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  };

  const handleAddComment = async () => {
    if (!newComment.trim()) return;
    if (!userId) {
      toast.error('Please sign in to participate');
      return;
    }

    setLoading(true);
    try {
      const timestamp = includeTimestamp && videoRef?.current
        ? Math.floor(videoRef.current.currentTime)
        : null;

      const { error } = await supabase.from('lesson_discussions').insert({
        lesson_id: lessonId,
        user_id: userId,
        content: newComment.trim(),
        timestamp_seconds: timestamp,
        is_instructor_note: isInstructor,
        parent_id: null,
      });

      if (error) throw error;

      setNewComment('');
      setIncludeTimestamp(false);
      toast.success('Comment added');
      loadDiscussions();
    } catch (err) {
      toast.error('Failed to add comment');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleReply = async (parentId: string) => {
    if (!replyContent.trim()) return;
    if (!userId) {
      toast.error('Please sign in to reply');
      return;
    }

    try {
      const { error } = await supabase.from('lesson_discussions').insert({
        lesson_id: lessonId,
        user_id: userId,
        content: replyContent.trim(),
        parent_id: parentId,
        is_instructor_note: isInstructor,
      });

      if (error) throw error;

      setReplyContent('');
      setReplyTo(null);
      toast.success('Reply added');
      loadDiscussions();
    } catch (err) {
      toast.error('Failed to add reply');
    }
  };

  const handleEdit = async (id: string) => {
    if (!editContent.trim()) return;

    try {
      const { error } = await supabase
        .from('lesson_discussions')
        .update({ content: editContent.trim(), updated_at: new Date().toISOString() })
        .eq('id', id)
        .eq('user_id', userId);

      if (error) throw error;

      setEditingId(null);
      setEditContent('');
      toast.success('Comment updated');
      loadDiscussions();
    } catch (err) {
      toast.error('Failed to update comment');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this comment?')) return;

    try {
      const { error } = await supabase
        .from('lesson_discussions')
        .delete()
        .eq('id', id)
        .eq('user_id', userId);

      if (error) {
        // Try as instructor
        const { error: adminError } = await supabase
          .from('lesson_discussions')
          .delete()
          .eq('id', id);
        if (adminError) throw adminError;
      }

      toast.success('Comment deleted');
      loadDiscussions();
    } catch (err) {
      toast.error('Failed to delete comment');
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const renderComment = (comment: LessonDiscussion, isReply = false) => {
    const isOwn = comment.user_id === userId;
    const isEditing = editingId === comment.id;
    const replies = discussions.filter(d => d.parent_id === comment.id);

    return (
      <div key={comment.id} className={`${isReply ? 'ml-12 mt-3' : 'mb-4'}`}>
        <div className={`p-4 rounded-xl ${comment.is_instructor_note ? 'bg-yellow-500/10 border border-yellow-500/20' : 'bg-gray-800/50'}`}>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-primary-500/20 flex items-center justify-center flex-shrink-0">
              {comment.user?.avatar_url ? (
                <img src={comment.user.avatar_url} alt="" className="w-8 h-8 rounded-full" />
              ) : (
                <User className="w-4 h-4 text-primary-400" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-semibold text-white">
                  {comment.user?.first_name} {comment.user?.last_name}
                </span>
                {comment.is_instructor_note && (
                  <span className="text-xs px-2 py-0.5 bg-yellow-500/20 text-yellow-400 rounded-full">
                    Instructor
                  </span>
                )}
                <span className="text-xs text-gray-500">
                  {new Date(comment.created_at).toLocaleDateString()}
                </span>
              </div>

              {comment.timestamp_seconds !== null && (
                <button
                  onClick={() => {
                    if (videoRef?.current) {
                      videoRef.current.currentTime = comment.timestamp_seconds!;
                      videoRef.current.play();
                    }
                  }}
                  className="inline-flex items-center gap-1 text-xs text-primary-400 hover:text-primary-300 mb-2"
                >
                  <Clock className="w-3 h-3" />
                  @ {formatTime(comment.timestamp_seconds)}
                </button>
              )}

              {isEditing ? (
                <div className="space-y-2">
                  <textarea
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    className="w-full p-3 bg-gray-900 border border-gray-700 rounded-xl text-white text-sm resize-none"
                    rows={3}
                  />
                  <div className="flex gap-2">
                    <Button size="sm" onClick={() => handleEdit(comment.id)}>Save</Button>
                    <Button size="sm" variant="ghost" onClick={() => { setEditingId(null); setEditContent(''); }}>
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <p className="text-gray-300 text-sm whitespace-pre-wrap">{comment.content}</p>
              )}

              {!isEditing && (
                <div className="flex items-center gap-4 mt-3">
                  <button
                    onClick={() => setReplyTo(replyTo === comment.id ? null : comment.id)}
                    className="text-xs text-gray-500 hover:text-primary-400 flex items-center gap-1"
                  >
                    <MessageCircle className="w-3 h-3" />
                    Reply
                  </button>

                  {isOwn && (
                    <>
                      <button
                        onClick={() => { setEditingId(comment.id); setEditContent(comment.content); }}
                        className="text-xs text-gray-500 hover:text-blue-400 flex items-center gap-1"
                      >
                        <Edit2 className="w-3 h-3" />
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(comment.id)}
                        className="text-xs text-gray-500 hover:text-red-400 flex items-center gap-1"
                      >
                        <Trash2 className="w-3 h-3" />
                        Delete
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Reply Input */}
        {replyTo === comment.id && (
          <div className="ml-12 mt-3">
            <div className="flex gap-2">
              <textarea
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                placeholder="Write a reply..."
                className="flex-1 p-3 bg-gray-800 border border-gray-700 rounded-xl text-white text-sm resize-none"
                rows={2}
              />
              <Button onClick={() => handleReply(comment.id)} disabled={!replyContent.trim()}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Render Replies */}
        {replies.length > 0 && (
          <div className="mt-3">
            {replies.map(reply => renderComment(reply, true))}
          </div>
        )}
      </div>
    );
  };

  const topLevelComments = discussions.filter(d => !d.parent_id);

  return (
    <div className="space-y-6">
      {/* Add Comment */}
      <div className="bg-gray-800/30 rounded-2xl p-4">
        <h3 className="text-sm font-semibold text-white mb-3">Start a Discussion</h3>
        <textarea
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Ask a question or share your thoughts..."
          className="w-full p-4 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder:text-gray-600 resize-none focus:border-primary-500 outline-none"
          rows={4}
        />
        <div className="flex items-center justify-between mt-3">
          {videoRef?.current && (
            <label className="flex items-center gap-2 text-sm text-gray-400 cursor-pointer">
              <input
                type="checkbox"
                checked={includeTimestamp}
                onChange={(e) => setIncludeTimestamp(e.target.checked)}
                className="rounded border-gray-600 bg-gray-800 text-primary-500"
              />
              Include current video timestamp
            </label>
          )}
          <Button
            onClick={handleAddComment}
            isLoading={loading}
            disabled={!newComment.trim()}
          >
            <Send className="w-4 h-4 mr-2" />
            Post Comment
          </Button>
        </div>
      </div>

      {/* Comments List */}
      <div>
        {topLevelComments.length > 0 ? (
          topLevelComments.map(comment => renderComment(comment))
        ) : (
          <div className="text-center py-12">
            <MessageCircle className="w-12 h-12 text-gray-700 mx-auto mb-4" />
            <p className="text-gray-400">No discussions yet. Be the first to ask a question!</p>
          </div>
        )}
      </div>
    </div>
  );
};
