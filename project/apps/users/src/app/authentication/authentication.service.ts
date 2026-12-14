import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { BlogUserEntity } from '../blog-user/blog-user.entity';
import { BlogUserMemoryRepository } from '../blog-user/blog-user.repository';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginUserDto } from './dto/login-user.dto';

@Injectable()
export class AuthenticationService {
  constructor(private readonly blogUserRepository: BlogUserMemoryRepository) {}

  public async register(dto: CreateUserDto): Promise<BlogUserEntity> {
    const { email, name, password, avatar } = dto;

    const existUser = await this.blogUserRepository.findByEmail(email);
    if (existUser) {
      throw new ConflictException('Пользователь с таким email уже существует');
    }

    const userEntity = await new BlogUserEntity({
      email,
      name,
      avatar,
      passwordHash: '',
    }).setPassword(password);

    return this.blogUserRepository.save(userEntity);
  }

  public async verifyUser(dto: LoginUserDto): Promise<BlogUserEntity> {
    const { email, password } = dto;
    const existUser = await this.blogUserRepository.findByEmail(email);

    if (!existUser) {
      throw new NotFoundException('Пользователь с таким email не найден');
    }

    const isPasswordCorrect = await existUser.comparePassword(password);
    if (!isPasswordCorrect) {
      throw new UnauthorizedException('Неверный пароль');
    }

    return existUser;
  }

  public async getUser(id: string): Promise<BlogUserEntity> {
    const existUser = await this.blogUserRepository.findById(id);

    if (!existUser) {
      throw new NotFoundException(`Пользователь с ID ${id} не найден`);
    }

    return existUser;
  }
}
