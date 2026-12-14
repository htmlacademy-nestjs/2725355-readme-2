import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { PostEntity } from './post.entity';
import { PostMemoryRepository } from './post.repository';

@Injectable()
export class PostService {
  constructor(private readonly postRepository: PostMemoryRepository) {}

  public async create(dto: CreatePostDto): Promise<PostEntity> {
    const postEntity = new PostEntity(dto as any);
    return this.postRepository.save(postEntity);
  }

  public async findAll(): Promise<PostEntity[]> {
    return this.postRepository.findAll();
  }

  public async findById(id: string): Promise<PostEntity> {
    const post = await this.postRepository.findById(id);
    if (!post) {
      throw new NotFoundException(`Публикация с ID ${id} не найдена`);
    }
    return post;
  }

  public async update(id: string, dto: Partial<CreatePostDto>): Promise<PostEntity> {
    const existPost = await this.findById(id);
    existPost.fillEntity({ ...existPost.toPOJO(), ...dto } as any);
    return this.postRepository.update(id, existPost);
  }

  public async delete(id: string): Promise<void> {
    await this.findById(id);
    await this.postRepository.deleteById(id);
  }
}
