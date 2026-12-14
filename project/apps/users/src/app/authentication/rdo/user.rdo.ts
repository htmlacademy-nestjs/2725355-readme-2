import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class UserRdo {
  @ApiProperty({ description: 'Уникальный ID пользователя', example: 'd9b2d63d-a233-4123-847a-7c35d9a18725' })
  @Expose()
  public id: string;

  @ApiProperty({ description: 'Email пользователя', example: 'user@example.com' })
  @Expose()
  public email: string;

  @ApiProperty({ description: 'Имя пользователя', example: 'Иван Иванов' })
  @Expose()
  public name: string;

  @ApiProperty({ description: 'Аватар пользователя', required: false })
  @Expose()
  public avatar?: string;

  @ApiProperty({ description: 'Дата регистрации' })
  @Expose()
  public createdAt: Date;

  @ApiProperty({ description: 'Количество публикаций', example: 0 })
  @Expose()
  public postsCount: number;

  @ApiProperty({ description: 'Количество подписчиков', example: 0 })
  @Expose()
  public subscribersCount: number;
}
