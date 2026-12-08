export interface Postinterface {
  _id: string;
  id: string;
  body: string;
  bookmarked: boolean;
  commentsCount: number;
  createdAt: string;
  image: string | null;
  isShare: boolean;
  likes: any[];
  likesCount: number;
  privacy: string;
  sharedPost: Postinterface | null;
  sharesCount: number;
  topComment: any | null;
  user: PostUser;
}

export interface PostUser {
  _id: string;
  name: string;
  username: string;
  photo: string;
}