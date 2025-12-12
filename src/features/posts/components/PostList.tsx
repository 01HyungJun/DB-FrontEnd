import type { PostSummary } from '../types';
import { PostCard } from './PostCard';

interface PostListProps {
  posts: PostSummary[];
}

export function PostList({ posts }: PostListProps) {
  if (posts.length === 0) {
    return <div className="min-h-3/4 text-center text-gray-500 py-8">게시글이 없습니다.</div>;
  }

  return (
    <ul className="space-y-2">
      {posts.map((post) => (
        <PostCard key={post.postId} post={post} />
      ))}
    </ul>
  );
}
