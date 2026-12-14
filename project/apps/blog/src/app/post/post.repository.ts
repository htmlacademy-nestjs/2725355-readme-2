import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { PostEntity } from './post.entity';

@Injectable()
export class PostMemoryRepository {
  private entities = new Map<string, ReturnType<PostEntity['toPOJO']>>();

  public async findById(id: string): Promise<PostEntity | null> {
    const found = this.entities.get(id);
    return found ? new PostEntity(found as any) : null;
  }

  public async findAll(): Promise<PostEntity[]> {
    return Array.from(this.entities.values()).map((item) => new PostEntity(item as any));
  }

  public async save(entity:PostEntity): Promise<PostEntity> {
    if (!entity.id) {
      entity.id = randomUUID();
    }
    this.entities.set(entity.id, entity.toPOJO());
    return entity;
  }

  public async update(id: string, entity: PostEntity): Promise<PostEntity> {
    entity.id = id;
    this.entities.set(id, entity.toPOJO());
    return entity;
  }

  public async deleteById(id: string): Promise<void> {
    this.entities.delete(id);
  }
}
