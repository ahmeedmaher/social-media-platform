
export interface SinglePostResponse {
  data: {
    post: {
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
      topComment: any | null;
      user: {
        _id: string;
        name: string;
        username: string;
        photo: string;
      };
      _id: string;
    };
  };

  message: string;
  success: boolean;
}
