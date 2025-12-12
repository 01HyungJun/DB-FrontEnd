export interface CommentReactions {
  likeCount: number;
  dislikeCount: number;
}

export interface Comment {
  userId: number;
  commentId: number;
  nickname: string;
  content: string;
  isDeleted: boolean;
  parentCommentId?: number | null;
  createAt: string;
  reactions: CommentReactions;
  children: Comment[];
}

export interface GetCommentsParams {
  page?: number;
  size?: number;
}

export interface GetCommentsData {
  comments: Comment[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export interface CreateCommentForm {
  content: string;
  parentCommentId?: number | null;
}