export enum PostType {
  Video = 'video',
  Text = 'text',
  Quote = 'quote',
  Photo = 'photo',
  Link = 'link',
}

export enum PostState {
  Published = 'published',
  Draft = 'draft',
}

export interface BasePost {
  id?: string;
  type: PostType;
  state: PostState;
  userId: string;
  createdAt?: Date;
  publishedAt?: Date;
  isRepost?: boolean;
  originalPostId?: string;
  originalUserId?: string;
  tags?: string[];
  likesCount?: number;
  commentsCount?: number;
}

export interface VideoPost extends BasePost {
  type: PostType.Video;
  title: string;
  videoUrl: string;
}

export interface TextPost extends BasePost {
  type: PostType.Text;
  title: string;
  announcement: string;
  text: string;
}

export interface QuotePost extends BasePost {
  type: PostType.Quote;
  quoteText: string;
  quoteAuthor: string;
}

export interface PhotoPost extends BasePost {
  type: PostType.Photo;
  photoUrl: string;
}

export interface LinkPost extends BasePost {
  type: PostType.Link;
  linkUrl: string;
  description?: string;
}

export type Post = VideoPost | TextPost | QuotePost | PhotoPost | LinkPost;
