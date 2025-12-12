import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCategories } from '../../categories/hooks';
import { useCreatePost } from '../hooks';
import { PostEditor } from '../components/PostEditor';
import { PostFileUploader } from '../components/PostFileUploader';
import type { TiptapJSON } from '../types';

export function PostWritePage() {
  const navigate = useNavigate();
  const hasAlertedRef = useRef(false);

  useEffect(() => {
    if (hasAlertedRef.current) return;

    const userId = localStorage.getItem('userId');
    if (!userId) {
      hasAlertedRef.current = true;
      alert('로그인 후 글쓰기가 가능합니다.');
      navigate('/login');
    }
  }, [navigate]);

  const { data: categoryData, isLoading: isCategoriesLoading } = useCategories();
  const createPostMutation = useCreatePost();

  const [title, setTitle] = useState('');
  const [categoryId, setCategoryId] = useState<number | ''>('');
  const [tagInput, setTagInput] = useState('');
  const [tagNames, setTagNames] = useState<string[]>([]);
  const [content, setContent] = useState<TiptapJSON | null>(null);
  const [files, setFiles] = useState<File[]>([]);

  // 첨부 파일 미리보기용 URL
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);

  useEffect(() => {
    const urls = files.map((file) => URL.createObjectURL(file));
    setPreviewUrls(urls);

    // cleanup: 이전에 만든 URL 해제
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [files]);

  const handleSubmit = () => {
    if (categoryId === '') {
      alert('카테고리를 선택하세요.');
      return;
    }
    if (!title.trim()) {
      alert('제목을 입력하세요.');
      return;
    }
    if (!content) {
      alert('본문을 작성하세요.');
      return;
    }

    const cleanTags =
      tagInput
        .split(',')
        .map((v) => v.trim())
        .filter(Boolean) || [];

    const allTags = Array.from(new Set([...tagNames, ...cleanTags]));

    createPostMutation.mutate(
      {
        categoryId: Number(categoryId),
        title: title.trim(),
        content,
        tagNames: allTags,
        newFiles: files,
      },
      {
        onSuccess: (data) => {
          navigate(`/posts/${data.postId}`);
        },
      },
    );
  };

  if (isCategoriesLoading) {
    return <div className="max-w-3xl mx-auto py-8">카테고리 불러오는 중...</div>;
  }

  return (
    <div className="max-w-3xl mx-auto py-8 space-y-6">
      <h1 className="text-2xl font-bold mb-2">게시글 작성</h1>

      {/* 제목 */}
      <div className="space-y-1">
        <label className="text-sm font-semibold">제목</label>
        <input
          type="text"
          className="border rounded w-full px-3 py-2 text-sm"
          placeholder="제목을 입력하세요"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      {/* 카테고리 */}
      <div className="space-y-1">
        <label className="text-sm font-semibold pr-3">카테고리</label>
        <select
          className="border rounded px-3 py-2 text-sm"
          value={categoryId}
          onChange={(e) =>
            setCategoryId(e.target.value === '' ? '' : Number(e.target.value))
          }
        >
          <option value="">카테고리를 선택하세요</option>
          {categoryData?.categories.map((c) => (
            <option key={c.categoryId} value={c.categoryId}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* 태그 (간단히 쉼표 구분 입력) */}
      <div className="space-y-1">
        <label className="text-sm font-semibold">태그</label>
        <input
          type="text"
          className="border rounded w-full px-3 py-2 text-sm"
          placeholder="예: 반도체, 공정, 질문  (쉼표로 구분)"
          value={tagInput}
          onChange={(e) => setTagInput(e.target.value)}
        />
      </div>

      {/* 에디터 */}
      <div className="space-y-1">
        <label className="text-sm font-semibold">본문</label>
        <PostEditor initialValue="" onChange={setContent} />
      </div>

      {/* 파일 업로더 */}
      <div className="space-y-1">
        <label className="text-sm font-semibold">첨부 파일</label>
        <PostFileUploader files={files} onChange={setFiles} />
      </div>

      {/* 첨부 이미지/파일 미리보기 */}
      {files.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-sm font-semibold text-gray-700">
            첨부 파일 미리보기
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {files.map((file, idx) => {
              const isImage = file.type.startsWith('image/');
              const previewUrl = previewUrls[idx];

              return (
                <figure
                  key={`${file.name}-${idx}`}
                  className="border rounded-lg bg-gray-50 p-3 flex flex-col"
                >
                  {isImage && previewUrl ? (
                    <img
                      src={previewUrl}
                      alt={file.name}
                      className="max-h-80 object-contain mx-auto"
                    />
                  ) : (
                    <div className="text-xs break-all text-gray-700">
                      {file.name}
                    </div>
                  )}
                  <figcaption className="mt-2 text-xs text-gray-600 truncate">
                    {file.name}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>
      )}

      {/* 버튼 */}
      <div className="flex justify-end gap-2 pt-4">
        <button
          type="button"
          className="px-4 py-2 text-sm border rounded"
          onClick={() => navigate('/posts')}
        >
          취소
        </button>
        <button
          type="button"
          className="px-4 py-2 text-sm rounded bg-blue-600 text-white disabled:opacity-50"
          disabled={createPostMutation.isPending}
          onClick={handleSubmit}
        >
          {createPostMutation.isPending ? '등록 중...' : '등록하기'}
        </button>
      </div>
    </div>
  );
}
