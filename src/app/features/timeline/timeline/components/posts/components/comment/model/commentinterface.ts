export interface CommentCreator {
  _id: string;
  name: string;
  username: string;
  photo: string;
   
  commentCreator: CommentCreator;
  content: string;
  createdAt: string;
  image: string;
  likes: string[];
  parentComment: string | null;
  post: string;
  repliesCount: number;
}

