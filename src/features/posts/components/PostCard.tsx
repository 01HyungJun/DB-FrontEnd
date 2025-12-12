import { useNavigate } from 'react-router-dom';
import type { PostSummary } from '../types';

interface PostCardProps {
  post: PostSummary;
}

export function PostCard({ post }: PostCardProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/posts/${post.postId}`);
  };

  return (
    <li
      className="border rounded-lg px-4 py-3 hover:bg-gray-50 cursor-pointer"
      onClick={handleClick}
    >
      <div className="text-lg font-semibold">{post.title}</div>
      <div className="mt-1 text-sm text-gray-500">
        {post.categoryName} · {post.nickname}
      </div>
      <div className="mt-1 text-xs text-gray-400">
        {post.createAt}
      </div>
    </li>
  );
}
