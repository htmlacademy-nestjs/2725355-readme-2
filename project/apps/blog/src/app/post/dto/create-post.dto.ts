import { ApiProperty } from '@nestjs/swagger';
import { PostType } from '@project/types';

export class CreatePostDto {
  @ApiProperty({ enum: PostType, example: PostType.Text })
  public type: PostType;

  @ApiProperty({ example: 'user-uuid-123' })
  public userId: string;

  @ApiProperty({ required: false, example: ['nestjs', 'backend'] })
  public tags?: string[];

  @ApiProperty({ required: false, example: 'Заголовок новой публикации в блоге' })
  public title?: string;

  @ApiProperty({ required: false, example: 'https://youtube.com' })
  public videoUrl?: string;

  @ApiProperty({ required: false, example: 'Краткий анонс статьи (минимум 50 символов для валидации)...' })
  public announcement?: string;

  @ApiProperty({ required: false, example: 'Полный текст статьи (минимум 100 символов для валидации)...' })
  public text?: string;

  @ApiProperty({ required: false, example: 'Текст интересной цитаты минимум 20 символов' })
  public quoteText?: string;

  @ApiProperty({ required: false, example: 'Автор цитаты' })
  public quoteAuthor?: string;

  @ApiProperty({ required: false, example: '/uploads/photo.jpg' })
  public photoUrl?: string;

  @ApiProperty({ required: false, example: 'https://htmlacademy.ru' })
  public linkUrl?: string;

  @ApiProperty({ required: false, example: 'Описание полезной ссылки' })
  public description?: string;
}
