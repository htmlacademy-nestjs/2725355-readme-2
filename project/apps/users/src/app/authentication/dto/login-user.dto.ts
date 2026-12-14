import { ApiProperty } from '@nestjs/swagger';

export class LoginUserDto {
  @ApiProperty({
    description: 'Email пользователя',
    example: 'user@example.com',
  })
  public email: string;

  @ApiProperty({
    description: 'Пароль пользователя',
    example: '123456',
  })
  public password: string;
}
