export interface User {
  id?: string;
  email: string;
  name: string;
  avatar?: string;
  createdAt?: Date;
  postsCount?: number;
  subscribersCount?: number;
}

export interface AuthUser extends User {
  passwordHash: string;
}
