import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class UserRdo {
  @ApiProperty({
    description: 'Уникальный идентификатор пользователя',
    example: '658170cbb954e9f5b905ccf4',
  })
  @Expose()
  public id: string;

  @ApiProperty({
    description: 'Email пользователя',
    example: 'user@example.com',
  })
  @Expose()
  public email: string;

  @ApiProperty({
    description: 'Имя и фамилия пользователя',
    example: 'Иван Иванов',
  })
  @Expose()
  public name: string;

  @ApiProperty({
    description: 'Аватар пользователя',
    example: '/images/avatar.png',
    required: false,
  })
  @Expose()
  public avatar?: string;

  @ApiProperty({
    description: 'Дата регистрации пользователя',
    example: '2026-12-15T00:00:00.000Z',
  })
  @Expose()
  public createdAt: Date;
}
