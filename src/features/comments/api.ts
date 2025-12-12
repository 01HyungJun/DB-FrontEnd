import { axiosClient } from '../../shared/lib/axiosClient';
import type { ApiResponse } from '../../shared/api/types';
import type {
  GetCommentsParams,
  GetCommentsData,
  CreateCommentForm,
} from './types';

// 댓글 목록 조회
export async function fetchComments(postId: number, params: GetCommentsParams): Promise<GetCommentsData> {
  const res = await axiosClient.get<ApiResponse<GetCommentsData>>(
    `/posts/${postId}/comments`,
    { params },
  );

  if (!res.data.success || !res.data.data) {
    throw new Error(res.data.error?.message ?? '댓글 조회 실패');
  }

  return res.data.data;
}

// 댓글 생성
export async function createComment(postId: number, form: CreateCommentForm): Promise<void> {
  const userIdStr = localStorage.getItem('userId');
  if (!userIdStr) throw new Error('로그인이 필요합니다.');
  const userId = Number(userIdStr);

  const body = {
    userId,
    content: form.content,
    parentCommentId: form.parentCommentId ?? null,
  };

  const res = await axiosClient.post<ApiResponse<null>>(
    `/posts/${postId}/comments`,
    body
  );

  if (!res.data.success) {
    throw new Error(res.data.error?.message ?? '댓글 작성 실패');
  }
}

// 댓글 수정
export async function updateComment(commentId: number, content: string): Promise<void> {
  const userIdStr = localStorage.getItem('userId');
  if (!userIdStr) throw new Error('로그인이 필요합니다.');
  const userId = Number(userIdStr);

  const body = { userId, content };

  const res = await axiosClient.patch<ApiResponse<null>>(
    `/comments/${commentId}`,
    body,
  );

  if (!res.data.success) {
    throw new Error(res.data.error?.message ?? '댓글 수정 실패');
  }
}

// 댓글 삭제
export async function deleteComment(commentId: number): Promise<void> {
  const userIdStr = localStorage.getItem('userId');
  if (!userIdStr) throw new Error('로그인이 필요합니다.');
  const userId = Number(userIdStr);

  const res = await axiosClient.delete<ApiResponse<null>>(
    `/comments/${commentId}`,
    {
      // DELETE + body
      data: { userId },
    },
  );

  if (!res.data.success) {
    throw new Error(res.data.error?.message ?? '댓글 삭제 실패');
  }
}

// 댓글 반응(좋아요/싫어요)
export async function reactComment(
  commentId: number,
  reactionType: boolean,
): Promise<void> {
  const userIdStr = localStorage.getItem('userId');
  if (!userIdStr) {
    throw new Error('로그인이 필요한 기능입니다.');
  }
  const userId = Number(userIdStr);

  const body = { userId, reactionType };

  const res = await axiosClient.post<ApiResponse<null>>(
    `/comments/${commentId}/reactions`,
    body,
  );

  if (!res.data.success) {
    throw new Error(res.data.error?.message ?? '댓글 반응 처리에 실패했습니다.');
  }
}