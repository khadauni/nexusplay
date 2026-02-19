'use client';

import { useState, useEffect, useCallback } from 'react';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { formatDistanceToNow } from '@/lib/dateUtils';

interface CommentUser {
  id: string;
  name: string | null;
  image: string | null;
  level: number;
}

interface Comment {
  id: string;
  content: string;
  createdAt: string;
  isEdited: boolean;
  user: CommentUser;
  replies: Comment[];
  _count: { likes: number; replies: number };
}

interface CommentsSectionProps {
  slug: string;
}

export function CommentsSection({ slug }: CommentsSectionProps) {
  const { data: session } = useSession();
  const [comments, setComments] = useState<Comment[]>([]);
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [newComment, setNewComment] = useState('');
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchComments = useCallback(async (p: number) => {
    try {
      const res = await fetch(`/api/games/${slug}/comments?page=${p}`);
      if (res.ok) {
        const data = await res.json();
        setComments(data.comments);
        setLikedIds(data.likedCommentIds || []);
        setTotal(data.total);
        setTotalPages(data.totalPages);
      }
    } catch (error) {
      console.error('Fetch comments error:', error);
    } finally {
      setIsLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    fetchComments(page);
  }, [fetchComments, page]);

  const handleSubmit = async (parentId?: string) => {
    const content = parentId ? replyContent : newComment;
    if (!content.trim() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      const res = await fetch(`/api/games/${slug}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: content.trim(), parentId }),
      });

      if (res.ok) {
        if (parentId) {
          setReplyContent('');
          setReplyTo(null);
        } else {
          setNewComment('');
        }
        fetchComments(1);
        setPage(1);
      }
    } catch (error) {
      console.error('Submit comment error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLike = async (commentId: string) => {
    if (!session?.user) return;

    try {
      const res = await fetch(`/api/games/${slug}/comments/${commentId}/like`, {
        method: 'POST',
      });

      if (res.ok) {
        const data = await res.json();
        setLikedIds((prev) =>
          data.liked ? [...prev, commentId] : prev.filter((id) => id !== commentId)
        );
        // Update like count in state
        setComments((prev) =>
          prev.map((c) => {
            if (c.id === commentId) {
              return { ...c, _count: { ...c._count, likes: data.likeCount } };
            }
            return {
              ...c,
              replies: c.replies.map((r) =>
                r.id === commentId
                  ? { ...r, _count: { ...r._count, likes: data.likeCount } }
                  : r
              ),
            };
          })
        );
      }
    } catch (error) {
      console.error('Like error:', error);
    }
  };

  const CommentCard = ({ comment, isReply = false }: { comment: Comment; isReply?: boolean }) => (
    <div className={`${isReply ? 'ml-8 mt-3' : 'mt-4'}`}>
      <div className="flex gap-3">
        {/* Avatar */}
        <div className="flex-shrink-0">
          {comment.user.image ? (
            <img src={comment.user.image} alt="" className="w-8 h-8 rounded-full" />
          ) : (
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-300/30 to-accent-electric/30 flex items-center justify-center text-xs font-bold text-white">
              {(comment.user.name || '?')[0].toUpperCase()}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-medium text-white">
              {comment.user.name || 'Player'}
            </span>
            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-brand-300/10 text-brand-300 font-medium">
              Lv.{comment.user.level}
            </span>
            <span className="text-xs text-slate-600">
              {formatDistanceToNow(comment.createdAt)}
            </span>
            {comment.isEdited && (
              <span className="text-xs text-slate-600">(edited)</span>
            )}
          </div>

          <p className="mt-1 text-sm text-slate-300 whitespace-pre-wrap break-words">
            {comment.content}
          </p>

          {/* Actions */}
          <div className="flex items-center gap-3 mt-2">
            <button
              onClick={() => handleLike(comment.id)}
              disabled={!session?.user}
              className={`flex items-center gap-1 text-xs transition-colors ${
                likedIds.includes(comment.id)
                  ? 'text-red-400'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <svg className="w-3.5 h-3.5" fill={likedIds.includes(comment.id) ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              {comment._count.likes > 0 && comment._count.likes}
            </button>

            {!isReply && session?.user && (
              <button
                onClick={() => setReplyTo(replyTo === comment.id ? null : comment.id)}
                className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
              >
                Reply
              </button>
            )}
          </div>

          {/* Reply form */}
          {replyTo === comment.id && (
            <div className="mt-3 flex gap-2">
              <input
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                placeholder="Write a reply..."
                className="flex-1 px-3 py-2 text-sm bg-white/[0.03] border border-white/[0.06] rounded-lg text-white placeholder:text-slate-600 focus:outline-none focus:border-brand-300/30"
                maxLength={2000}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSubmit(comment.id)}
              />
              <button
                onClick={() => handleSubmit(comment.id)}
                disabled={!replyContent.trim() || isSubmitting}
                className="px-3 py-2 text-xs font-medium rounded-lg bg-brand-300/10 text-brand-300 hover:bg-brand-300/20 transition-colors disabled:opacity-40"
              >
                Reply
              </button>
            </div>
          )}

          {/* Replies */}
          {comment.replies?.map((reply) => (
            <CommentCard key={reply.id} comment={reply} isReply />
          ))}
          {comment._count.replies > 3 && (
            <button className="mt-2 text-xs text-brand-300 hover:text-brand-300/80 transition-colors">
              View all {comment._count.replies} replies
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="mt-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-heading text-lg font-semibold text-white">
          Comments {total > 0 && <span className="text-slate-500 font-normal">({total})</span>}
        </h2>
      </div>

      {/* New comment form */}
      {session?.user ? (
        <div className="flex gap-3 mb-6">
          <div className="flex-shrink-0">
            {session.user.image ? (
              <img src={session.user.image} alt="" className="w-8 h-8 rounded-full" />
            ) : (
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-300/30 to-accent-electric/30 flex items-center justify-center text-xs font-bold text-white">
                {(session.user.name || '?')[0].toUpperCase()}
              </div>
            )}
          </div>
          <div className="flex-1">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Share your thoughts about this game..."
              rows={3}
              maxLength={2000}
              className="w-full px-4 py-3 text-sm bg-white/[0.03] border border-white/[0.06] rounded-xl text-white placeholder:text-slate-600 focus:outline-none focus:border-brand-300/30 resize-none"
            />
            <div className="flex items-center justify-between mt-2">
              <span className="text-xs text-slate-600">
                {newComment.length}/2000
              </span>
              <button
                onClick={() => handleSubmit()}
                disabled={!newComment.trim() || isSubmitting}
                className="px-4 py-2 text-sm font-medium rounded-lg bg-gradient-to-r from-brand-300 to-accent-electric text-white hover:brightness-110 transition-all disabled:opacity-40 disabled:hover:brightness-100"
              >
                {isSubmitting ? 'Posting...' : 'Post Comment'}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="mb-6 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] text-center">
          <p className="text-sm text-slate-400">
            <Link href="/login" className="text-brand-300 hover:text-brand-300/80 font-medium">
              Sign in
            </Link>
            {' '}to join the conversation
          </p>
        </div>
      )}

      {/* Comments list */}
      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex gap-3 animate-pulse">
              <div className="w-8 h-8 rounded-full bg-white/[0.06]" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-24 bg-white/[0.06] rounded" />
                <div className="h-12 bg-white/[0.06] rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : comments.length === 0 ? (
        <p className="text-sm text-slate-500 text-center py-8">
          No comments yet. Be the first to share your thoughts!
        </p>
      ) : (
        <>
          {comments.map((comment) => (
            <CommentCard key={comment.id} comment={comment} />
          ))}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-6">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-3 py-1.5 text-xs rounded-lg bg-white/[0.03] text-slate-400 hover:text-white disabled:opacity-40 transition-colors"
              >
                Previous
              </button>
              <span className="text-xs text-slate-500">
                Page {page} of {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="px-3 py-1.5 text-xs rounded-lg bg-white/[0.03] text-slate-400 hover:text-white disabled:opacity-40 transition-colors"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
