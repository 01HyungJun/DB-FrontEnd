import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { usePosts } from '../hooks';
import { PostList } from '../components/PostList';
import { useCategories } from '../../categories/hooks';

export function PostListPage() {
  const [page, setPage] = useState(0);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | undefined>(
    undefined,
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const tagName = searchParams.get('tagName') ?? undefined;

  const { data: categoryData, isLoading: isCategoriesLoading } = useCategories();

  const { data, isLoading, isError } = usePosts({
    page,
    size: 10,
    categoryId: selectedCategoryId,
    tagName,
  });

  useEffect(() => {
    setPage(0);
  }, [tagName]);

  const handleChangeCategory = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    const next = value === '' ? undefined : Number(value);
    setSelectedCategoryId(next);
    setPage(0);
  };

  const handleClearTagFilter = () => {
    const next = new URLSearchParams(searchParams);
    next.delete('tagName');
    setSearchParams(next);
    setPage(0);
  };

  if (isLoading || isCategoriesLoading) {
    return (
      <div className="w-full max-w-4xl mx-auto text-center py-8 ">
        불러오는 중...
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="w-full max-w-4xl mx-auto text-center py-8">
        게시글 로딩에 실패했습니다.
      </div>
    );
  }

  const { posts, page: currentPage, totalPages } = data;

  return (
    <div className="w-full max-w-4xl mx-auto py-8">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">게시글 목록</h1>

        <div className="flex items-center gap-2">
          <span className="text-sm">카테고리</span>
          <select
            value={selectedCategoryId ?? ''}
            onChange={handleChangeCategory}
            className="border rounded px-2 py-1 text-sm"
          >
            <option value="">전체</option>
            {categoryData?.categories.map((c) => (
              <option key={c.categoryId} value={c.categoryId}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 태그 필터 표시 */}
      {tagName && (
        <div className="mb-3 flex items-center gap-2 text-sm">
          <span className="text-gray-600">
            태그 검색: <span className="font-semibold">#{tagName}</span>
          </span>
          <button
            type="button"
            onClick={handleClearTagFilter}
            className="px-2 py-1 border rounded text-xs hover:bg-gray-50"
          >
            필터 해제
          </button>
        </div>
      )}

      <PostList posts={posts} />

      <div className="flex items-center justify-center gap-4 mt-6 text-sm">
        <button
          disabled={currentPage === 0}
          onClick={() => setPage((p) => Math.max(p - 1, 0))}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          이전
        </button>
        <span>
          {currentPage + 1} / {totalPages}
        </span>
        <button
          disabled={currentPage + 1 >= totalPages}
          onClick={() => {
            if (currentPage + 1 < totalPages) {
              setPage((p) => p + 1);
            }
          }}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          다음
        </button>
      </div>
    </div>
  );
}
