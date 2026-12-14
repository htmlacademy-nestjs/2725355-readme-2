import { Post, PostState, PostType } from '@project/types';

export class PostEntity {
  public id?: string;
  public type: PostType;
  public state: PostState;
  public userId: string;
  public createdAt?: Date;
  public publishedAt?: Date;
  public isRepost?: boolean;
  public originalPostId?: string;
  public originalUserId?: string;
  public tags?: string[];
  public likesCount?: number;
  public commentsCount?: number;

  // Специфичные поля для 5 типов публикаций
  public title?: string;
  public videoUrl?: string;
  public announcement?: string;
  public text?: string;
  public quoteText?: string;
  public quoteAuthor?: string;
  public photoUrl?: string;
  public linkUrl?: string;
  public description?: string;

  constructor(post?: Partial<Post>) {
    if (!post) {
      return;
    }
    this.fillEntity(post);
  }

  public toPOJO() {
    return {
      id: this.id,
      type: this.type,
      state: this.state,
      userId: this.userId,
      createdAt: this.createdAt,
      publishedAt: this.publishedAt,
      isRepost: this.isRepost,
      originalPostId: this.originalPostId,
      originalUserId: this.originalUserId,
      tags: this.tags,
      likesCount: this.likesCount,
      commentsCount: this.commentsCount,
      title: this.title,
      videoUrl: this.videoUrl,
      announcement: this.announcement,
      text: this.text,
      quoteText: this.quoteText,
      quoteAuthor: this.quoteAuthor,
      photoUrl: this.photoUrl,
      linkUrl: this.linkUrl,
      description: this.description,
    };
  }

  public fillEntity(post: Partial<Post>): void {
    Object.assign(this, post);
    this.state = post.state ?? PostState.Published;
    this.createdAt = post.createdAt ?? new Date();
    this.publishedAt = post.publishedAt ?? new Date();
    this.isRepost = post.isRepost ?? false;
    this.likesCount = post.likesCount ?? 0;
    this.commentsCount = post.commentsCount ?? 0;
    this.tags = post.tags ? Array.from(new Set(post.tags.map((t) => t.toLowerCase()))) : [];
  }
}
