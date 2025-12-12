// features/comments/components/PostComments.tsx
import { useState } from 'react';
import { useComments } from '../hooks';
import { CommentItem } from './CommentItem';
import { CommentForm } from './CommentForm';

export function PostComments({ postId }: { postId: number }) {
  const [page, setPage] = useState(0);
  const size = 10;

  const { data, isLoading, isError } = useComments(postId, { page, size });

  const totalPages = data?.totalPages ?? 0;

  const handlePrev = () => {
    setPage((prev) => Math.max(prev - 1, 0));
  };

  const handleNext = () => {
    if (!data) return;
    setPage((prev) => Math.min(prev + 1, data.totalPages - 1));
  };

  const handleMovePage = (target: number) => {
    if (!data) return;
    if (target < 0 || target >= data.totalPages) return;
    setPage(target);
  };

  return (
    <section className="w-full max-w-3xl mx-auto mt-10 border-t pt-6">
      <h2 className="text-lg font-semibold mb-4">댓글</h2>

      {isLoading && <div className="text-sm text-gray-500">댓글 불러오는 중...</div>}
      {isError && (
        <div className="text-sm text-red-500">댓글을 불러오지 못했습니다.</div>
      )}

      {!isLoading && !isError && data && (
        <>
          {data.comments.length === 0 ? (
            <div className="text-gray-500 text-sm">첫 댓글을 남겨보세요.</div>
          ) : (
            <>
              <ul className="space-y-1">
                {data.comments.map((comment) => (
                  <CommentItem key={comment.commentId} postId={postId} comment={comment} />
                ))}
              </ul>

              {/* 페이징 영역 */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 mt-4 text-sm">
                  <button
                    type="button"
                    className="px-2 py-1 border rounded disabled:opacity-50"
                    onClick={handlePrev}
                    disabled={page === 0}
                  >
                    이전
                  </button>

                  {/* 간단한 페이지 번호들 */}
                  {Array.from({ length: totalPages }).map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className={`px-2 py-1 border rounded ${
                        idx === page ? 'bg-blue-600 text-white' : ''
                      }`}
                      onClick={() => handleMovePage(idx)}
                    >
                      {idx + 1}
                    </button>
                  ))}

                  <button
                    type="button"
                    className="px-2 py-1 border rounded disabled:opacity-50"
                    onClick={handleNext}
                    disabled={page >= totalPages - 1}
                  >
                    다음
                  </button>
                </div>
              )}
            </>
          )}
        </>
      )}

      {/* 댓글 작성 폼 */}
      <CommentForm postId={postId} />
    </section>
  );
}
