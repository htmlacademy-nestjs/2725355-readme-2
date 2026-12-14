import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CreatePostDto } from './dto/create-post.dto';
import { PostService } from './post.service';

@ApiTags('posts')
@Controller('posts')
export class PostController {
  constructor(private readonly postService: PostService) {}

  @ApiOperation({ summary: 'Создание новой публикации' })
  @ApiResponse({ status: HttpStatus.CREATED, description: 'Публикация создана' })
  @Post()
  public async create(@Body() dto: CreatePostDto) {
    const post = await this.postService.create(dto);
    return post.toPOJO();
  }

  @ApiOperation({ summary: 'Получение списка публикаций' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Список публикаций' })
  @Get()
  public async index() {
    const posts = await this.postService.findAll();
    return posts.map((post) => post.toPOJO());
  }

  @ApiOperation({ summary: 'Детальная информация о публикации' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Публикация найдена' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Публикация не найдена' })
  @Get(':id')
  public async show(@Param('id') id: string) {
    const post = await this.postService.findById(id);
    return post.toPOJO();
  }

  @ApiOperation({ summary: 'Редактирование публикации' })
  @Patch(':id')
  public async update(@Param('id') id: string, @Body() dto: Partial<CreatePostDto>) {
    const updatedPost = await this.postService.update(id, dto);
    return updatedPost.toPOJO();
  }

  @ApiOperation({ summary: 'Удаление публикации' })
  @HttpCode(HttpStatus.NO_CONTENT)
  @Delete(':id')
  public async destroy(@Param('id') id: string) {
    await this.postService.delete(id);
  }
}
