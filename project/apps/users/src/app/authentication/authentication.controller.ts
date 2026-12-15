import {
  BadRequestException,
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
} from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { plainToInstance } from 'class-transformer';
import { Types } from 'mongoose';
import { AuthenticationService } from './authentication.service';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginUserDto } from './dto/login-user.dto';
import { UserRdo } from './rdo/user.rdo';

@ApiTags('authentication')
@Controller('auth')
export class AuthenticationController {
  constructor(
    private readonly authService: AuthenticationService,
  ) {}

  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Новый пользователь успешно создан',
    type: UserRdo,
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'Пользователь с таким email уже существует',
  })
  @Post('register')
  public async create(@Body() dto: CreateUserDto): Promise<UserRdo> {
    const newUser = await this.authService.register(dto);
    return plainToInstance(UserRdo, newUser.toPOJO(), { excludeExtraneousValues: true });
  }

  @ApiResponse({
    type: UserRdo,
    status: HttpStatus.OK,
    description: 'Пользователь успешно авторизован',
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Неверный пароль или логин',
  })
  @HttpCode(HttpStatus.OK)
  @Post('login')
  public async login(@Body() dto: LoginUserDto): Promise<UserRdo> {
    const verifiedUser = await this.authService.verifyUser(dto);
    return plainToInstance(UserRdo, verifiedUser.toPOJO(), { excludeExtraneousValues: true });
  }

  @ApiResponse({
    type: UserRdo,
    status: HttpStatus.OK,
    description: 'Детальная информация о пользователе получена',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Пользователь не найден',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Некорректный формат MongoDB ID',
  })
  @Get(':id')
  public async show(@Param('id') id: string): Promise<UserRdo> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Некорректный ID пользователя');
    }

    const existUser = await this.authService.getUser(id);
    return plainToInstance(UserRdo, existUser.toPOJO(), { excludeExtraneousValues: true });
  }
}
