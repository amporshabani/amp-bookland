export interface CommentUser {
  _id: string;
  firstName: string;
  lastName: string;
}

export interface Comment {
  _id: string;
  book: string;
  user: CommentUser;
  text: string;
  parentId: string | null;
  likes: string[];
  createdAt: string;
  updatedAt: string;
  rating?: number;
}

export interface ToggleLikeResponse {
  likesCount: number;
  isLiked: boolean;
}

export interface BookCommentsResponse {
  success: boolean;
  data: Comment[]; 
  nextPage: number | null;
}
