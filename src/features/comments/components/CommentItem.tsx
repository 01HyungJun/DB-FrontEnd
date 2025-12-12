import { useState } from 'react';
import type { Comment } from '../types';
import { useCreateComment, useUpdateComment, useDeleteComment, useCommentReaction } from '../hooks';
import { formatDateTime } from '../../../shared/lib/formatDate';

interface Props {
  postId: number;
  comment: Comment;
}

export function CommentItem({ postId, comment }: Props) {
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [replyContent, setReplyContent] = useState('');

  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(comment.content);

  const createCommentMutation = useCreateComment(postId);
  const updateCommentMutation = useUpdateComment(postId);
  const deleteCommentMutation = useDeleteComment(postId);
  const commentReactionMutation = useCommentReaction(postId);

  const userIdStr = localStorage.getItem('userId');
  const myUserId = userIdStr ? Number(userIdStr) : null;
  const isLoggedIn = !!userIdStr;
  const isMine = myUserId !== null && myUserId === comment.userId;
  const isDeleted = (comment as any).isDeleted === true || comment.content === '삭제된 댓글입니다.';

  // ===== 반응 처리 =====
  const handleLike = () => {
    if (!isLoggedIn) {
      alert('로그인 후 이용 가능합니다.');
      return;
    }
    commentReactionMutation.mutate({
      commentId: comment.commentId,
      reactionType: true,
    });
  };

  const handleDislike = () => {
    if (!isLoggedIn) {
      alert('로그인 후 이용 가능합니다.');
      return;
    }
    commentReactionMutation.mutate({
      commentId: comment.commentId,
      reactionType: false,
    });
  };

  // ===== 대댓글 작성 =====
  const handleClickReply = () => {
    if (!isLoggedIn) {
      alert('로그인 후 대댓글을 작성할 수 있습니다.');
      return;
    }
    setShowReplyForm((prev) => !prev);
  };

  const handleSubmitReply = () => {
    if (!replyContent.trim()) {
      alert('내용을 입력하세요.');
      return;
    }

    createCommentMutation.mutate(
      {
        content: replyContent.trim(),
        parentCommentId: comment.commentId,
      },
      {
        onSuccess: () => {
          setReplyContent('');
          setShowReplyForm(false);
        },
      },
    );
  };

  const handleCancelReply = () => {
    setReplyContent('');
    setShowReplyForm(false);
  };

  // ===== 댓글 수정 =====
  const handleClickEdit = () => {
    if (!isMine || isDeleted) return;
    setEditContent(comment.content);
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditContent(comment.content);
  };

  const handleSubmitEdit = () => {
    if (!editContent.trim()) {
      alert('내용을 입력하세요.');
      return;
    }

    updateCommentMutation.mutate(
      { commentId: comment.commentId, content: editContent.trim() },
      {
        onSuccess: () => {
          setIsEditing(false);
        },
      },
    );
  };

  // ===== 댓글 삭제 =====
  const handleDelete = () => {
    if (!isMine || isDeleted) return;
    if (!window.confirm('댓글을 삭제하시겠습니까?')) return;

    deleteCommentMutation.mutate(comment.commentId);
  };

  return (
    <li className="py-3 border-l pl-3 mb-3">
      <div className="font-semibold text-sm">{comment.nickname}</div>

      {/* 내용 영역: 삭제 여부에 따라 분기 */}
      {isEditing && !isDeleted ? (
        <div className="mt-1">
          <textarea
            rows={2}
            className="w-full border rounded px-2 py-1 text-xs resize-none"
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            disabled={updateCommentMutation.isPending}
          />
          <div className="flex justify-end gap-2 mt-1 text-xs">
            <button
              type="button"
              className="px-2 py-1 border rounded"
              onClick={handleCancelEdit}
              disabled={updateCommentMutation.isPending}
            >
              취소
            </button>
            <button
              type="button"
              className="px-2 py-1 rounded bg-blue-600 text-white disabled:opacity-50"
              onClick={handleSubmitEdit}
              disabled={updateCommentMutation.isPending}
            >
              {updateCommentMutation.isPending ? '저장 중...' : '저장'}
            </button>
          </div>
        </div>
      ) : isDeleted ? (
        <div className="mt-1 text-xs text-gray-400 italic">
          삭제된 댓글입니다.
        </div>
      ) : (
        <div className="text-sm mt-1 whitespace-pre-wrap">
          {comment.content}
        </div>
      )}

      {/* 메타 + 버튼들 */}
      <div className="text-xs text-gray-400 mt-1 flex items-center gap-3">
      <span>{formatDateTime(comment.createAt)}</span>
      {!isDeleted && (
        <>
        <button
            type="button"
            className="flex items-center gap-1 disabled:opacity-50"
            onClick={handleLike}
            disabled={commentReactionMutation.isPending}
        >
            <span>👍</span>
            <span>{comment.reactions.likeCount}</span>
        </button>

        <button
            type="button"
            className="flex items-center gap-1 disabled:opacity-50"
            onClick={handleDislike}
            disabled={commentReactionMutation.isPending}
        >
            <span>👎</span>
            <span>{comment.reactions.dislikeCount}</span>
        </button>
        </>
      )}

        {/* 답글 버튼: 삭제된 댓글이면 숨김 */}
        {!isDeleted && (
          <button
            type="button"
            className="text-xs text-blue-600 hover:underline"
            onClick={handleClickReply}
          >
            답글
          </button>
        )}

        {/* 내 댓글 + 삭제 안 된 경우에만 수정/삭제 버튼 */}
        {isMine && !isDeleted && !isEditing && (
          <>
            <button
              type="button"
              className="text-xs text-gray-600 hover:underline"
              onClick={handleClickEdit}
            >
              수정
            </button>
            <button
              type="button"
              className="text-xs text-red-500 hover:underline"
              onClick={handleDelete}
              disabled={deleteCommentMutation.isPending}
            >
              삭제
            </button>
          </>
        )}
      </div>

      {/* 대댓글 작성 폼 */}
      {showReplyForm && !isDeleted && (
        <div className="mt-2 ml-4">
          <textarea
            rows={2}
            className="w-full border rounded px-2 py-1 text-xs resize-none"
            placeholder="답글을 입력하세요."
            value={replyContent}
            onChange={(e) => setReplyContent(e.target.value)}
            disabled={createCommentMutation.isPending}
          />
          <div className="flex justify-end gap-2 mt-1">
            <button
              type="button"
              className="px-2 py-1 text-xs border rounded"
              onClick={handleCancelReply}
              disabled={createCommentMutation.isPending}
            >
              취소
            </button>
            <button
              type="button"
              className="px-2 py-1 text-xs rounded bg-blue-600 text-white disabled:opacity-50"
              disabled={createCommentMutation.isPending}
              onClick={handleSubmitReply}
            >
              {createCommentMutation.isPending ? '작성 중...' : '등록'}
            </button>
          </div>
        </div>
      )}

      {/* 자식 댓글들 (대댓글 목록) */}
      {comment.children.length > 0 && (
        <ul className="ml-4 mt-2 pl-3 space-y-2">
          {comment.children.map((child) => (
            <CommentItem
              key={child.commentId}
              postId={postId}
              comment={child}
            />
          ))}
        </ul>
      )}
    </li>
  );
}