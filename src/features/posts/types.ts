// tiptap JSON 대략적인 타입 (유연하게 any 허용)
export type TiptapJSON = any;

// 게시글 목록 한 줄
export interface PostSummary {
  postId: number;
  title: string;
  nickname: string;
  categoryName: string;
  createAt: string; // ISO 문자열
}

// 태그
export interface Tag {
  tagId: number;
  name: string;
}

// 파일
export type FileType = 'image' | 'audio' | 'video';

export interface PostFile {
  fileId: number;
  fileUrl: string;
  fileName: string;
  fileType: FileType;
  fileSize?: number;
}

// 반응
export interface PostReactions {
  likeCount: number;
  dislikeCount: number;
}

// 게시글 상세
export interface PostDetail {
  userId: number;
  postId: number;
  title: string;
  nickname: string;
  categoryName: string;
  content: TiptapJSON | string;
  createAt: string;
  updatedAt: string | null;
  tags: Tag[];
  reactions: PostReactions;
  files: PostFile[];
}

// 게시글 목록 조회 파라미터
export interface GetPostsParams {
  categoryId?: number;
  tagName?: string;
  keyword?: string;
  page?: number;
  size?: number;
}

// 게시글 목록 응답 데이터
export interface GetPostsData {
  posts: PostSummary[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export interface PostFormValues {
  categoryId: number;
  title: string;
  content: TiptapJSON;
  tagNames: string[];
  newFiles: File[];
  deleteFileIds?: number[];
}