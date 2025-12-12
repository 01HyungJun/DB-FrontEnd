import { Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from '../shared/components/layout/AppLayout';
import { LoginPage } from '../features/auth/pages/LoginPage';
import { RegisterPage } from '../features/auth/pages/RegisterPage';
import { PostListPage } from '../features/posts/pages/PostListPage';
import { PostDetailPage } from '../features/posts/pages/PostDetailPage';
import { PostWritePage } from '../features/posts/pages/PostWritePage';
import { PostEditPage } from '../features/posts/pages/PostEditPage';

export function AppRouter() {
  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<Navigate to="/posts" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route path="/posts" element={<PostListPage />} />
        <Route path="/posts/write" element={<PostWritePage />} />
        <Route path="/posts/:postId" element={<PostDetailPage />} />
        <Route path="/posts/:postId/edit" element={<PostEditPage />} />

        {/* 잘못된 주소 → 목록으로 */}
        <Route path="*" element={<Navigate to="/posts" replace />} />
      </Routes>
    </AppLayout>
  );
}