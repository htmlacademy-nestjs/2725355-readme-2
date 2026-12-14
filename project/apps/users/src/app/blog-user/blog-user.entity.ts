import { AuthUser } from '@project/types';
import { compare, genSalt, hash } from 'bcrypt';

const SALT_ROUNDS = 10;

export class BlogUserEntity implements AuthUser {
  public id?: string;
  public email: string;
  public name: string;
  public avatar?: string;
  public passwordHash: string;
  public createdAt?: Date;
  public postsCount?: number;
  public subscribersCount?: number;

  constructor(user?: AuthUser) {
    if (!user) {
      return;
    }
    this.fillEntity(user);
  }

  public toPOJO() {
    return {
      id: this.id,
      email: this.email,
      name: this.name,
      avatar: this.avatar,
      passwordHash: this.passwordHash,
      createdAt: this.createdAt,
      postsCount: this.postsCount,
      subscribersCount: this.subscribersCount,
    };
  }

  public fillEntity(user: AuthUser): void {
    this.id = user.id;
    this.email = user.email;
    this.name = user.name;
    this.avatar = user.avatar;
    this.passwordHash = user.passwordHash;
    this.createdAt = user.createdAt ?? new Date();
    this.postsCount = user.postsCount ?? 0;
    this.subscribersCount = user.subscribersCount ?? 0;
  }

  public async setPassword(password: string): Promise<BlogUserEntity> {
    const salt = await genSalt(SALT_ROUNDS);
    this.passwordHash = await hash(password, salt);
    return this;
  }

  public async comparePassword(password: string): Promise<boolean> {
    return compare(password, this.passwordHash);
  }
}
