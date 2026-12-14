import { Module } from '@nestjs/common';
import { PostController } from './post.controller';
import { PostMemoryRepository } from './post.repository';
import { PostService } from './post.service';

@Module({
  controllers: [PostController],
  providers: [PostService, PostMemoryRepository],
  exports: [PostService],
})
export class PostModule {}
