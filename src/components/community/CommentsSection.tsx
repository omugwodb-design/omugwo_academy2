import React, { useState, useCallback } from 'react';
import { MessageCircle, Heart, MoreHorizontal, CornerDownRight, Reply, Trash2, Edit3, Flag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { supabase } from '../../lib/supabase';
import { Avatar } from '../../components/ui/Avatar';
import { Button } from '../../components/ui/Button';
import { useAuthStore } from '../../stores/authStore';
import { useConfirm } from '../../hooks/useConfirm';

interface Comment {
  id: string;
  post_id: string;
  parent_id: string | null;
  user_id: string;
  content: string;
  created_at: string;
  updated_at: string;
  likes_count?: number;
  replies_count?: number;
  user?: {
    name: string;
    avatar_url?: string;
  };
}

interface CommentThreadProps {
  comment: Comment;
  postId: string;
  depth?: number;
  onReply: (parentId: string, content: string) => Promise<void>;
  onEdit: (commentId: string, content: string) => Promise<void>;
  onDelete: (commentId: string) => Promise<void>;
  onLike: (commentId: string) => Promise<void>;
  replies?: Comment[];
  allComments: Comment[];
}

const MAX_DEPTH = 3; // Maximum nesting level for comments

const CommentThread: React.FC<CommentThreadProps> = ({
  comment,
  postId,
  depth = 0,
  onReply,
  onEdit,
  onDelete,
  onLike,
  replies = [],
  allComments,
}) => {
  const { confirm, ConfirmDialog } = useConfirm();
  const { user } = useAuthStore();
  const [isReplying, setIsReplying] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [replyContent, setReplyContent] = useState('');
  const [editContent, setEditContent] = useState(comment.content);
  const [showReplies, setShowReplies] = useState(true);
  const [showActions, setShowActions] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(comment.likes_count || 0);

  const isAuthor = user?.id === comment.user_id;
  const canReply = depth < MAX_DEPTH;

  // Get nested replies for this comment
  const nestedReplies = allComments.filter(c => c.parent_id === comment.id);

  const handleSubmitReply = async () => {
    if (!replyContent.trim()) return;
    
    try {
      await onReply(comment.id, replyContent);
      setReplyContent('');
      setIsReplying(false);
      toast.success('Reply posted!');
    } catch (error) {
      toast.error('Failed to post reply');
    }
  };

  const handleSubmitEdit = async () => {
    if (!editContent.trim() || editContent === comment.content) {
      setIsEditing(false);
      return;
    }

    try {
      await onEdit(comment.id, editContent);
      setIsEditing(false);
      toast.success('Comment updated!');
    } catch (error) {
      toast.error('Failed to update comment');
    }
  };

  const handleDelete = async () => {
    const confirmed = await confirm({
      title: 'Delete Comment',
      description: 'Are you sure you want to delete this comment?',
      confirmText: 'Delete',
      danger: true,
    });
    if (!confirmed) return;

    try {
      await onDelete(comment.id);
      toast.success('Comment deleted');
    } catch (error) {
      toast.error('Failed to delete comment');
    }
  };

  const handleLike = async () => {
    try {
      await onLike(comment.id);
      setIsLiked(!isLiked);
      setLikesCount(prev => isLiked ? prev - 1 : prev + 1);
    } catch (error) {
      toast.error('Failed to like comment');
    }
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 1) return 'just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className={`${depth > 0 ? 'ml-8 border-l-2 border-gray-100 pl-4' : ''}`}
    >
      <div className="flex gap-3 group">
        {/* Avatar */}
        <Avatar
          src={comment.user?.avatar_url}
          name={comment.user?.name || '?'}
          size="sm"
        />

        <div className="flex-1 min-w-0">
          {/* Comment Header */}
          <div className="flex items-center gap-2 mb-1">
            <span className="font-semibold text-sm text-gray-900">
              {comment.user?.name || 'Unknown User'}
            </span>
            <span className="text-xs text-gray-500">
              {formatTime(comment.created_at)}
            </span>
            {comment.updated_at !== comment.created_at && (
              <span className="text-xs text-gray-400">(edited)</span>
            )}
          </div>

          {/* Comment Content */}
          {isEditing ? (
            <div className="space-y-2">
              <textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                rows={3}
                autoFocus
              />
              <div className="flex gap-2">
                <Button size="sm" onClick={handleSubmitEdit}>Save</Button>
                <Button size="sm" variant="ghost" onClick={() => setIsEditing(false)}>Cancel</Button>
              </div>
            </div>
          ) : (
            <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap">
              {comment.content}
            </p>
          )}

          {/* Comment Actions */}
          <div className="flex items-center gap-4 mt-2">
            <button
              onClick={handleLike}
              className={`flex items-center gap-1 text-xs font-medium transition-colors ${
                isLiked ? 'text-red-500' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
              {likesCount > 0 && <span>{likesCount}</span>}
            </button>

            {canReply && (
              <button
                onClick={() => setIsReplying(!isReplying)}
                className="flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-gray-700 transition-colors"
              >
                <Reply className="w-4 h-4" />
                Reply
              </button>
            )}

            {nestedReplies.length > 0 && (
              <button
                onClick={() => setShowReplies(!showReplies)}
                className="flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-gray-700 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                {showReplies ? 'Hide' : 'Show'} {nestedReplies.length} {nestedReplies.length === 1 ? 'reply' : 'replies'}
              </button>
            )}

            {/* More Actions Menu */}
            <div className="relative ml-auto">
              <button
                onClick={() => setShowActions(!showActions)}
                className="p-1 rounded-full hover:bg-gray-100 text-gray-400 opacity-0 group-hover:opacity-100 transition-all"
              >
                <MoreHorizontal className="w-4 h-4" />
              </button>

              <AnimatePresence>
                {showActions && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute right-0 top-full mt-1 bg-white rounded-lg shadow-lg border border-gray-100 py-1 min-w-[120px] z-10"
                  >
                    {isAuthor ? (
                      <>
                        <button
                          onClick={() => { setIsEditing(true); setShowActions(false); }}
                          className="w-full px-3 py-2 text-sm text-left hover:bg-gray-50 flex items-center gap-2"
                        >
                          <Edit3 className="w-4 h-4" />
                          Edit
                        </button>
                        <button
                          onClick={() => { handleDelete(); setShowActions(false); }}
                          className="w-full px-3 py-2 text-sm text-left hover:bg-gray-50 text-red-600 flex items-center gap-2"
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => { setShowActions(false); }}
                        className="w-full px-3 py-2 text-sm text-left hover:bg-gray-50 text-orange-600 flex items-center gap-2"
                      >
                        <Flag className="w-4 h-4" />
                        Report
                      </button>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Reply Input */}
          <AnimatePresence>
            {isReplying && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-3"
              >
                <div className="flex gap-2">
                  <div className="flex-1">
                    <textarea
                      value={replyContent}
                      onChange={(e) => setReplyContent(e.target.value)}
                      placeholder="Write a reply..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none text-sm"
                      rows={2}
                      autoFocus
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && e.metaKey) {
                          handleSubmitReply();
                        }
                      }}
                    />
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-xs text-gray-400">Cmd+Enter to post</span>
                      <div className="flex gap-2">
                        <Button size="sm" variant="ghost" onClick={() => setIsReplying(false)}>
                          Cancel
                        </Button>
                        <Button 
                          size="sm" 
                          onClick={handleSubmitReply}
                          disabled={!replyContent.trim()}
                        >
                          Reply
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Nested Replies */}
      <AnimatePresence>
        {showReplies && nestedReplies.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mt-4 space-y-4"
          >
            {nestedReplies.map((reply) => (
              <CommentThread
                key={reply.id}
                comment={reply}
                postId={postId}
                depth={depth + 1}
                onReply={onReply}
                onEdit={onEdit}
                onDelete={onDelete}
                onLike={onLike}
                allComments={allComments}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// Main Comments Section Component
interface CommentsSectionProps {
  postId: string;
  initialComments?: Comment[];
}

export const CommentsSection: React.FC<CommentsSectionProps> = ({
  postId,
  initialComments = [],
}) => {
  const { user } = useAuthStore();
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [newComment, setNewComment] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Load comments on mount
  React.useEffect(() => {
    loadComments();
  }, [postId]);

  const loadComments = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('community_comments')
        .select(`
          *,
          user:users(full_name),
          likes:community_likes(count)
        `)
        .eq('post_id', postId)
        .order('created_at', { ascending: true });

      if (error) throw error;

      const commentsWithCounts = (data || []).map(comment => ({
        ...comment,
        likes_count: comment.likes?.[0]?.count || 0,
      }));

      setComments(commentsWithCounts);
    } catch (error) {
      toast.error('Failed to load comments');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReply = async (parentId: string, content: string) => {
    if (!user) {
      toast.error('Please sign in to comment');
      return;
    }

    const { data, error } = await supabase
      .from('community_comments')
      .insert({
        post_id: postId,
        parent_id: parentId,
        user_id: user.id,
        content,
      })
      .select('*, user:users(full_name)')
      .single();

    if (error) throw error;

    setComments(prev => [...prev, data]);

    // Update post comment count
    await supabase.rpc('increment_comment_count', { post_id: postId });
  };

  const handleEdit = async (commentId: string, content: string) => {
    const { error } = await supabase
      .from('community_comments')
      .update({ content, updated_at: new Date().toISOString() })
      .eq('id', commentId);

    if (error) throw error;

    setComments(prev => prev.map(c => 
      c.id === commentId ? { ...c, content, updated_at: new Date().toISOString() } : c
    ));
  };

  const handleDelete = async (commentId: string) => {
    const { error } = await supabase
      .from('community_comments')
      .delete()
      .eq('id', commentId);

    if (error) throw error;

    setComments(prev => prev.filter(c => c.id !== commentId));
  };

  const handleLike = async (commentId: string) => {
    if (!user) {
      toast.error('Please sign in to like');
      return;
    }

    // Toggle like
    const { data: existing } = await supabase
      .from('community_likes')
      .select('*')
      .eq('comment_id', commentId)
      .eq('user_id', user.id)
      .single();

    if (existing) {
      await supabase.from('community_likes').delete().eq('id', existing.id);
    } else {
      await supabase.from('community_likes').insert({
        comment_id: commentId,
        user_id: user.id,
      });
    }
  };

  const handlePostComment = async () => {
    if (!newComment.trim() || !user) return;

    try {
      const { data, error } = await supabase
        .from('community_comments')
        .insert({
          post_id: postId,
          user_id: user.id,
          content: newComment,
        })
        .select('*, user:users(full_name)')
        .single();

      if (error) throw error;

      setComments(prev => [...prev, data]);
      setNewComment('');
      toast.success('Comment posted!');

      // Update post comment count
      await supabase.rpc('increment_comment_count', { post_id: postId });
    } catch (error) {
      toast.error('Failed to post comment');
    }
  };

  // Separate root comments from replies
  const rootComments = comments.filter(c => !c.parent_id);

  return (
    <div className="space-y-6">
      {/* New Comment Input */}
      {user && (
        <div className="flex gap-3">
          <Avatar
            src={user?.avatarUrl}
            name={user?.fullName || '?'}
            size="sm"
          />
          <div className="flex-1">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Add a comment..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
              rows={3}
            />
            <div className="flex justify-end mt-2">
              <Button 
                onClick={handlePostComment}
                disabled={!newComment.trim() || isLoading}
              >
                Post Comment
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Comments List */}
      <div className="space-y-4">
        {rootComments.length === 0 ? (
          <p className="text-center text-gray-500 py-8">
            No comments yet. Be the first to share your thoughts!
          </p>
        ) : (
          rootComments.map((comment) => (
            <CommentThread
              key={comment.id}
              comment={comment}
              postId={postId}
              onReply={handleReply}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onLike={handleLike}
              allComments={comments}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default CommentsSection;
