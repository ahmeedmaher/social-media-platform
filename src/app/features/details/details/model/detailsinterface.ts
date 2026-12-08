export interface Postinter {
 
  body: string;
  bookmarked: boolean;
  commentsCount: number;
  createdAt: string;
  id: string;
  isShare: boolean;
  likes: any[];
  likesCount: number;
  privacy: string;
  sharedPost: null;
  sharesCount: number;
  topComment: null;
  _id: string;

  user: {
    _id: string;
    name: string;
    username: string;
    photo: string;
  };
}
 


