import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  fetchPosts,
  fetchPostDetail,
  createPost,
  updatePost,
  deletePost,
  reactPost,
} from './api';
import type {
  GetPostsData,
  GetPostsParams,
  PostDetail,
  PostFormValues,
} from './types';

// 게시글 목록 조회 훅
export function usePosts(params: GetPostsParams) {
  return useQuery({
    queryKey: ['posts', params] as const,
    queryFn: () => fetchPosts(params),
    placeholderData: (previousData) => previousData,
  });
}

// 게시글 상세 조회 훅
export function usePostDetail(postId: number) {
  return useQuery({
    queryKey: ['posts', postId] as const,
    queryFn: () => fetchPostDetail(postId),
  });
}

// 게시글 생성 훅
export function useCreatePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (form: PostFormValues) => createPost(form),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });
}

// 게시글 수정 훅
export function useUpdatePost(postId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (form: PostFormValues) => updatePost(postId, form),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      queryClient.invalidateQueries({ queryKey: ['posts', postId] });
    },
  });
}

// 게시글 삭제 훅
export function useDeletePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (postId: number) => deletePost(postId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });
}

// 게시글 반응 훅
export function usePostReaction(postId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (reactionType: boolean) => reactPost(postId, reactionType),
    onSuccess: () => {
      // 상세 + 목록 둘 다 새로고침
      queryClient.invalidateQueries({ queryKey: ['posts', postId] });
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });
}