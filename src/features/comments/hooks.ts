import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchComments, createComment, updateComment, deleteComment, reactComment } from './api';
import type { GetCommentsParams, CreateCommentForm } from './types';

export function useComments(postId: number, params: GetCommentsParams) {
  return useQuery({
    queryKey: ['comments', postId, params] as const,
    queryFn: () => fetchComments(postId, params),
  });
}

export function useCreateComment(postId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (form: CreateCommentForm) => createComment(postId, form),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments', postId] });
    },
  });
}

// 댓글 수정 훅
export function useUpdateComment(postId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (params: { commentId: number; content: string }) =>
      updateComment(params.commentId, params.content),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments', postId] });
    },
  });
}

// 댓글 삭제 훅
export function useDeleteComment(postId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (commentId: number) => deleteComment(commentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments', postId] });
    },
  });
}

// 댓글 반응 훅
export function useCommentReaction(postId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (params: { commentId: number; reactionType: boolean }) =>
      reactComment(params.commentId, params.reactionType),
    onSuccess: () => {
      // 해당 게시글의 댓글 목록 전부 무효화 (page 상관없이)
      queryClient.invalidateQueries({ queryKey: ['comments', postId] });
    },
  });
}