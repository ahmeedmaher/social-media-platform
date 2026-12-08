export interface NotificationItem {
  _id: string;
  id?: string;
  type?: string;
  message?: string;
  text?: string;
  isRead?: boolean;
  unread?: boolean;
  read?: boolean;
  createdAt?: string;
  sender?: NotificationUser;
  user?: NotificationUser;
  [key: string]: unknown;
}

export interface NotificationUser {
  _id?: string;
  name?: string;
  username?: string;
  photo?: string;
  [key: string]: unknown;
}

export interface NotificationResponse {
  success?: boolean;
  message?: string;
  data: {
    notifications?: NotificationItem[];
    results?: NotificationItem[];
    page?: number;
    limit?: number;
    total?: number;
    [key: string]: unknown;
  };
}
