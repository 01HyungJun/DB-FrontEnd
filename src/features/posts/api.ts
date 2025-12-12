import { axiosClient } from '../../shared/lib/axiosClient';
import type { ApiResponse } from '../../shared/api/types';
import type {
  GetPostsParams,
  GetPostsData,
  PostDetail,
  PostFormValues,
} from './types';

// 게시글 목록 조회
export async function fetchPosts(params: GetPostsParams): Promise<GetPostsData> {
  const res = await axiosClient.get<ApiResponse<GetPostsData>>('/posts', {
    params,
  });

  if (!res.data.success || !res.data.data) {
    throw new Error(res.data.error?.message ?? '게시글 목록 조회에 실패했습니다.');
  }

  return res.data.data; // { posts, page, size, totalElements, totalPages }
}

// 게시글 상세 조회
export async function fetchPostDetail(postId: number): Promise<PostDetail> {
  const res = await axiosClient.get<ApiResponse<PostDetail>>(`/posts/${postId}`);

  if (!res.data.success || !res.data.data) {
    throw new Error(res.data.error?.message ?? '게시글 상세 조회에 실패했습니다.');
  }

  return res.data.data;
}

interface PostCreateResponse {
  postId: number;
}

// 게시글 생성
export async function createPost(form: PostFormValues): Promise<PostCreateResponse> {
  const formData = new FormData();

  const userIdStr = localStorage.getItem('userId');
  if (!userIdStr) {
    throw new Error('로그인이 필요한 기능입니다.');
  }
  const userId = Number(userIdStr);

  const postPart = {
    userId,
    categoryId: form.categoryId,
    title: form.title,
    content: JSON.stringify(form.content),
    tagNames: form.tagNames,
  };

  formData.append(
    'post',
    new Blob([JSON.stringify(postPart)], {
      type: 'application/json',
    }),
  );

  form.newFiles.forEach((file) => {
    formData.append('files', file);
  });

  const res = await axiosClient.post<ApiResponse<PostCreateResponse>>(
    '/posts',
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    },
  );

  if (!res.data.success || !res.data.data) {
    throw new Error(res.data.error?.message ?? '게시글 생성에 실패했습니다.');
  }

  return res.data.data;
}

// 게시글 수정
export async function updatePost(postId: number, form: PostFormValues) {
  const formData = new FormData();

  const userIdStr = localStorage.getItem('userId');
  if (!userIdStr) {
    throw new Error('로그인이 필요한 기능입니다.');
  }
  const userId = Number(userIdStr);

  const postPart = {
    userId,
    categoryId: form.categoryId,
    title: form.title,
    content: JSON.stringify(form.content),
    tags: form.tagNames,
    deleteFileIds: form.deleteFileIds ?? [],
  };

  formData.append(
    'post',
    new Blob([JSON.stringify(postPart)], {
      type: 'application/json',
    }),
  );

  form.newFiles.forEach((file) => {
    formData.append('newFiles', file);
  });

  const res = await axiosClient.patch<ApiResponse<PostDetail>>(
    `/posts/${postId}`,
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    },
  );

  if (!res.data.success) {
    throw new Error(res.data.error?.message ?? '게시글 수정에 실패했습니다.');
  }

  return res.data.data;
}

// 게시글 삭제
export async function deletePost(postId: number) {
  const userIdStr = localStorage.getItem('userId');
  if (!userIdStr) {
    throw new Error('로그인이 필요한 기능입니다.');
  }
  const userId = Number(userIdStr);

  const res = await axiosClient.delete<ApiResponse<null>>(
    `/posts/${postId}`,
    {
      data: {
        userId,
      },
    },
  );

  if (!res.data.success) {
    throw new Error(res.data.error?.message ?? '게시글 삭제에 실패했습니다.');
  }

  return res.data.data;
}

// 게시글 반응(좋아요/싫어요)
export async function reactPost(postId: number, reactionType: boolean) {
  const userIdStr = localStorage.getItem('userId');
  if (!userIdStr) {
    throw new Error('로그인이 필요한 기능입니다.');
  }
  const userId = Number(userIdStr);

  const body = { userId, reactionType };

  const res = await axiosClient.post<ApiResponse<null>>(
    `/posts/${postId}/reactions`,
    body,
  );

  if (!res.data.success) {
    throw new Error(res.data.error?.message ?? '게시글 반응 처리에 실패했습니다.');
  }

  return res.data.data; // null
}