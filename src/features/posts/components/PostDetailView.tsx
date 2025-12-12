import { useNavigate } from 'react-router-dom';
import type { PostDetail } from '../types';
import { PostContentViewer } from './PostContentViewer';
import { formatDateTime } from '../../../shared/lib/formatDate';

type Props = {
    post: PostDetail
    onClickLike?: () => void;
    onClickDislike?: () => void;
    likeDisabled?: boolean;
    dislikeDisabled?: boolean;
};

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080/api/v1';
const FILE_BASE_URL = API_BASE_URL.replace(/\/api\/v1\/?$/, '');

interface PostDetailViewProps {
  post: PostDetail;
}

export function PostDetailView({ post, onClickLike, onClickDislike, likeDisabled, dislikeDisabled, }: Props) {
  const navigate = useNavigate();

  // 첨부 파일 타입별 분리
  const attachments = post.files ?? [];
  const imageFiles = attachments.filter((f) => f.fileType?.startsWith('image/'));
  const videoFiles = attachments.filter((f) => f.fileType?.startsWith('video/'));
  const audioFiles = attachments.filter((f) => f.fileType?.startsWith('audio/'));
  const otherFiles = attachments.filter(
    (f) =>
      !f.fileType?.startsWith('image/') &&
      !f.fileType?.startsWith('video/') &&
      !f.fileType?.startsWith('audio/'),
  );

  return (
    <article className="w-full max-w-3xl mx-auto py-8">
      {/* 헤더 */}
      <header className="border-b pb-4 mb-4">
        <h1 className="text-2xl font-bold">{post.title}</h1>
        <div className="mt-2 text-sm text-gray-500">
          {post.categoryName} · {post.nickname}
        </div>
        <div className="mt-1 text-xs text-gray-400">
          작성: {formatDateTime(post.createAt)}
          {post.updatedAt && <> · 수정: {formatDateTime(post.updatedAt)}</>}
        </div>
        {post.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <button
                key={tag.tagId}
                type="button"
                onClick={() => navigate(`/posts?tagName=${tag.name}`)}
                className="px-2 py-0.5 text-xs rounded-full bg-gray-200 text-gray-600 hover:bg-gray-300"
              >
                #{tag.name}
              </button>
            ))}
          </div>
        )}
      </header>
      {/* 본문 (tiptap 뷰어) */}
      <section className="mb-6">
        <PostContentViewer content={post.content} />
      </section>

      {/* 첨부 미디어 미리보기 */}
      {attachments.length > 0 && (
        <section className="mt-6 border-t pt-4">
          <h2 className="text-sm font-semibold mb-3 text-gray-800">첨부 파일</h2>

          {/* 이미지들 */}
          {imageFiles.length > 0 && (
            <div className="mb-4 grid gap-4 md:grid-cols-2">
              {imageFiles.map((file) => (
                <figure
                  key={file.fileId}
                  className="border rounded-lg bg-gray-50 p-3 flex flex-col"
                >
                  <img
                    src={`${FILE_BASE_URL}${file.fileUrl}`}
                    alt={file.fileName ?? 'image'}
                    className="max-h-80 object-contain mx-auto"
                  />
                  <figcaption className="mt-2 text-xs text-gray-600 truncate">
                    {file.fileName}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}

          {/* 동영상들 */}
          {videoFiles.length > 0 && (
            <div className="mb-4 space-y-3">
              {videoFiles.map((file) => (
                <div key={file.fileId}>
                  <video
                    controls
                    className="w-full max-h-96 bg-black rounded-lg"
                    src={`${FILE_BASE_URL}${file.fileUrl}`}
                  />
                  <p className="mt-1 text-xs text-gray-600 truncate">{file.fileName}</p>
                </div>
              ))}
            </div>
          )}

          {/* 음성들 */}
          {audioFiles.length > 0 && (
            <div className="mb-4 space-y-2">
              {audioFiles.map((file) => (
                <div key={file.fileId}>
                  <audio controls src={`${FILE_BASE_URL}${file.fileUrl}`} />
                  <p className="mt-1 text-xs text-gray-600 truncate">{file.fileName}</p>
                </div>
              ))}
            </div>
          )}

          {/* 기타 파일은 링크로 */}
          {otherFiles.length > 0 && (
            <ul className="mt-2 space-y-1 text-sm text-blue-600">
              {otherFiles.map((file) => (
                <li key={file.fileId}>
                  <a
                    href={`${FILE_BASE_URL}${file.fileUrl}`}
                    className="hover:underline break-all"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {file.fileName ?? file.fileUrl}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {/* 반응 영역 */}
      <section className="mt-6 border-t pt-4 text-sm text-gray-600 flex gap-4">
        <button
          type="button"
          className="flex items-center gap-1 disabled:opacity-50"
          onClick={onClickLike}
          disabled={likeDisabled}
        >
          <span>👍</span>
          <span>{post.reactions.likeCount}</span>
        </button>
        <button
          type="button"
          className="flex items-center gap-1 disabled:opacity-50"
          onClick={onClickDislike}
          disabled={dislikeDisabled}
        >
          <span>👎</span>
          <span>{post.reactions.dislikeCount}</span>
        </button>
      </section>
    </article>
  );
}