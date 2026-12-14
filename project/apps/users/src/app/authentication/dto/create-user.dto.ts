import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({
    description: 'Уникальный email пользователя',
    example: 'user@example.com',
  })
  public email: string;

  @ApiProperty({
    description: 'Имя и фамилия пользователя (3-50 символов)',
    example: 'Иван Иванов',
  })
  public name: string;

  @ApiProperty({
    description: 'Пароль пользователя (6-12 символов)',
    example: '123456',
  })
  public password: string;

  @ApiProperty({
    description: 'Путь или ID аватара пользователя',
    required: false,
    example: '/avatars/user.png',
  })
  public avatar?: string;
}
