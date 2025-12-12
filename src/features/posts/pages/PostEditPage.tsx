// features/posts/pages/PostEditPage.tsx
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useCategories } from '../../categories/hooks';
import { usePostDetail, useUpdatePost } from '../hooks';
import { PostEditor } from '../components/PostEditor';
import { PostFileUploader } from '../components/PostFileUploader';
import type { TiptapJSON, PostDetail } from '../types';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080/api/v1';
const FILE_BASE_URL = API_BASE_URL.replace(/\/api\/v1\/?$/, '');

export function PostEditPage() {
  const { postId } = useParams<{ postId: string }>();
  const numericPostId = postId ? Number(postId) : NaN;

  const navigate = useNavigate();
  const { data: categoryData, isLoading: isCategoriesLoading } = useCategories();
  const { data: postData, isLoading: isPostLoading } = usePostDetail(numericPostId);
  const updatePostMutation = useUpdatePost(numericPostId);

  const [title, setTitle] = useState('');
  const [categoryId, setCategoryId] = useState<number | ''>('');
  const [tagInput, setTagInput] = useState('');
  const [tagNames] = useState<string[]>([]);
  const [content, setContent] = useState<TiptapJSON | null>(null);

  // 새로 추가할 파일들
  const [files, setFiles] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);

  // 기존 파일 중 삭제할 fileId 목록
  const [deleteFileIds, setDeleteFileIds] = useState<number[]>([]);

  // 새 파일 미리보기 URL 관리
  useEffect(() => {
    const urls = files.map((file) => URL.createObjectURL(file));
    setPreviewUrls(urls);

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [files]);

  // 상세 글 / 카테고리 로딩 완료 후 초기값 세팅
  useEffect(() => {
    if (!postData || !categoryData) return;

    const post: PostDetail = postData;

    setTitle(post.title);

    // categoryName → categoryId 매핑
    const matchedCategory = categoryData.categories.find(
      (c) => c.name === post.categoryName,
    );
    setCategoryId(matchedCategory ? matchedCategory.categoryId : '');

    // 태그 입력창: "반도체, 공정" 이런 식 문자열로
    if (post.tags && post.tags.length > 0) {
      setTagInput(post.tags.map((t) => t.name).join(', '));
    } else {
      setTagInput('');
    }

    // 본문
    let initialContent: TiptapJSON;
    if (typeof post.content === 'string') {
      try {
        initialContent = JSON.parse(post.content);
      } catch {
        // 혹시 파싱 실패하면 일단 기존 문자열 그대로 넣기
        initialContent = post.content as unknown as TiptapJSON;
      }
    } else {
      initialContent = post.content as TiptapJSON;
    }
    setContent(initialContent);

    setDeleteFileIds([]);
  }, [postData, categoryData]);

  const handleToggleDeleteFile = (fileId: number) => {
    setDeleteFileIds((prev) =>
      prev.includes(fileId) ? prev.filter((id) => id !== fileId) : [...prev, fileId],
    );
  };

  const handleSubmit = () => {
    if (!numericPostId || Number.isNaN(numericPostId)) {
      alert('잘못된 게시글 ID입니다.');
      return;
    }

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

    updatePostMutation.mutate(
      {
        categoryId: Number(categoryId),
        title: title.trim(),
        content,
        tagNames: allTags,
        newFiles: files,
        deleteFileIds,
      },
      {
        onSuccess: () => {
          navigate(`/posts/${numericPostId}`);
        },
      },
    );
  };

  if (!postId || Number.isNaN(numericPostId)) {
    return <div className="max-w-3xl mx-auto py-8">잘못된 접근입니다.</div>;
  }

  if (isCategoriesLoading || isPostLoading) {
    return <div className="max-w-3xl mx-auto py-8">게시글 정보를 불러오는 중...</div>;
  }

  if (!postData) {
    return <div className="max-w-3xl mx-auto py-8">게시글을 찾을 수 없습니다.</div>;
  }

  const post = postData as PostDetail;
  const existingFiles = post.files ?? [];

  return (
    <div className="max-w-3xl mx-auto py-8 space-y-6">
      <h1 className="text-2xl font-bold mb-2">게시글 수정</h1>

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

      {/* 태그 */}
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
        <PostEditor initialValue={content ?? ''} onChange={setContent} />
      </div>

      {/* 기존 첨부 파일 목록 + 삭제 체크 */}
      {existingFiles.length > 0 && (
        <section className="space-y-2">
            <h2 className="text-sm font-semibold text-gray-700">기존 첨부 파일</h2>
            <ul className="space-y-2 text-sm">
            {existingFiles.map((file) => {
                const type = (file.fileType as string)?.toLowerCase();
                const isImage =
                !!type && (type.startsWith('image/') || type === 'image');

                return (
                <li
                    key={file.fileId}
                    className="flex items-center gap-3 border rounded px-3 py-2 bg-gray-50"
                >
                    {isImage && (
                    <img
                        src={`${FILE_BASE_URL}${file.fileUrl}`}
                        alt={file.fileName ?? 'image'}
                        className="h-16 w-16 object-cover rounded border"
                    />
                    )}

                    <div className="flex-1 truncate">
                    <div className="text-xs text-gray-700 truncate">
                        {file.fileName ?? file.fileUrl}
                    </div>
                    </div>

                    <label className="flex items-center gap-1 text-xs text-red-600">
                    <input
                        type="checkbox"
                        checked={deleteFileIds.includes(file.fileId)}
                        onChange={() => handleToggleDeleteFile(file.fileId)}
                    />
                    삭제
                    </label>
                </li>
                );
            })}
            </ul>
        </section>
        )}

      {/* 새 파일 업로더 */}
      <div className="space-y-1">
        <label className="text-sm font-semibold">새로 첨부할 파일</label>
        <PostFileUploader files={files} onChange={setFiles} />
      </div>

      {/* 새 파일 미리보기 */}
      {files.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-sm font-semibold text-gray-700">
            새로 추가할 파일 미리보기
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
          onClick={() => navigate(`/posts/${numericPostId}`)}
        >
          취소
        </button>
        <button
          type="button"
          className="px-4 py-2 text-sm rounded bg-blue-600 text-white disabled:opacity-50"
          disabled={updatePostMutation.isPending}
          onClick={handleSubmit}
        >
          {updatePostMutation.isPending ? '수정 중...' : '수정하기'}
        </button>
      </div>
    </div>
  );
}
