import { useState } from 'react';
import { useCreateComment } from '../hooks';

export function CommentForm({ postId }: { postId: number }) {
  const [content, setContent] = useState('');
  const createCommentMutation = useCreateComment(postId);

  const isLoggedIn = !!localStorage.getItem('userId');

  const handleSubmit = () => {
    if (!isLoggedIn) {
      alert('로그인이 필요합니다.');
      return;
    }

    if (!content.trim()) {
      alert('내용을 입력하세요.');
      return;
    }

    createCommentMutation.mutate(
      { content: content.trim(), parentCommentId: null },
      {
        onSuccess: () => {
          setContent('');
        },
      }
    );
  };

  return (
    <div className="mt-4 space-y-2">
      <textarea
        rows={3}
        className="w-full border rounded px-3 py-2 text-sm resize-none"
        placeholder="댓글을 입력하세요"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        disabled={!isLoggedIn}
      />
      <div className="flex justify-end">
        <button
          type="button"
          className="px-4 py-2 bg-blue-600 text-white rounded text-sm disabled:opacity-50"
          disabled={!isLoggedIn || createCommentMutation.isPending}
          onClick={handleSubmit}
        >
          {createCommentMutation.isPending ? '작성 중...' : '작성'}
        </button>
      </div>
    </div>
  );
}