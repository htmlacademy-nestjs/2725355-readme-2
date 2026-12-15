export interface User {
  id?: string;
  _id?: unknown;
  email: string;
  name: string;
  avatar?: string;
  createdAt?: Date;
}

export interface AuthUser extends User {
  passwordHash: string;
}
