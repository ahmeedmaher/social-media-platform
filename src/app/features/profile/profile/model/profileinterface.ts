export interface ProfileUser {
  _id: string;
  name: string;
  username: string;
  email?: string;
  photo?: string;
  gender?: string;
  dateOfBirth?: string;
  followersCount?: number;
  followingCount?: number;
  postsCount?: number;
  [key: string]: unknown;
}

export interface ProfileResponse {
  success?: boolean;
  message?: string;
  data: {
    user?: ProfileUser;
    profile?: ProfileUser;
    [key: string]: unknown;
  };
}

export interface FollowSuggestion {
  _id: string;
  name: string;
  username: string;
  photo?: string;
  followersCount?: number;
  mutualFriendsCount?: number;
  [key: string]: unknown;
}

export interface SuggestionsResponse {
  success?: boolean;
  message?: string;
  data: {
    users?: FollowSuggestion[];
    suggestions?: FollowSuggestion[];
    [key: string]: unknown;
  };
}
