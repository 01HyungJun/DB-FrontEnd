// PostDetailPage.tsx
import { useParams, useNavigate } from 'react-router-dom';
import { usePostDetail, useDeletePost, usePostReaction } from '../hooks';
import { PostDetailView } from '../components/PostDetailView';
import { PostComments } from '../../comments/components/PostComments';

export function PostDetailPage() {
  const { postId } = useParams<{ postId: string }>();

  if (!postId) {
    return (
      <div className="w-full max-w-3xl mx-auto py-8">
        잘못된 요청입니다. (postId 없음)
      </div>
    );
  }

  const numericPostId = Number(postId);

  if (Number.isNaN(numericPostId)) {
    return (
      <div className="w-full max-w-3xl mx-auto py-8">
        잘못된 요청입니다. (postId가 숫자가 아님)
      </div>
    );
  }

  const navigate = useNavigate();
  const { data, isLoading, isError } = usePostDetail(numericPostId);

  const deletePostMutation = useDeletePost();
  const postReactionMutation = usePostReaction(numericPostId); // ★ 반응 훅

  const loginUserIdStr = localStorage.getItem('userId');
  const loginUserId = loginUserIdStr ? Number(loginUserIdStr) : null;

  const canEdit =
    !!data && loginUserId !== null && loginUserId === data.userId;

  // ====== 수정 ======
  const handleClickEdit = () => {
    navigate(`/posts/${postId}/edit`);
  };

  // ====== 삭제 ======
  const handleClickDelete = () => {
    if (!confirm('정말 이 게시글을 삭제하시겠습니까?')) return;

    deletePostMutation.mutate(numericPostId, {
      onSuccess: () => {
        navigate('/posts');
      },
    });
  };

  // ====== 반응(좋아요/싫어요) ======
  const handleClickLike = () => {
    if (!loginUserId) {
      alert('로그인 후 이용 가능합니다.');
      return;
    }
    postReactionMutation.mutate(true);
  };

  const handleClickDislike = () => {
    if (!loginUserId) {
      alert('로그인 후 이용 가능합니다.');
      return;
    }
    postReactionMutation.mutate(false);
  };

  if (isLoading) {
    return (
      <div className="w-full max-w-3xl mx-auto py-8">
        게시글 불러오는 중...
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="w-full max-w-3xl mx-auto py-8">
        게시글을 불러오지 못했습니다.
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto py-8">
      {/* 작성자일 때만 보이는 수정/삭제 버튼 */}
      {canEdit && (
        <div className="flex justify-end gap-2 mb-4 text-sm">
          <button
            type="button"
            className="px-3 py-1 border rounded"
            onClick={handleClickEdit}
          >
            수정
          </button>
          <button
            type="button"
            className="px-3 py-1 border rounded text-red-600 disabled:opacity-50"
            disabled={deletePostMutation.isPending}
            onClick={handleClickDelete}
          >
            {deletePostMutation.isPending ? '삭제 중...' : '삭제'}
          </button>
        </div>
      )}

      {/* 게시글 상세 + 반응 전달 */}
      <PostDetailView
        post={data}
        onClickLike={handleClickLike}
        onClickDislike={handleClickDislike}
        likeDisabled={postReactionMutation.isPending}
        dislikeDisabled={postReactionMutation.isPending}
      />

      {/* 댓글 */}
      <PostComments postId={numericPostId} />
    </div>
  );
}