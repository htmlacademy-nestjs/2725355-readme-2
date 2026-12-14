import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { BlogUserEntity } from './blog-user.entity';

@Injectable()
export class BlogUserMemoryRepository {
  private entities = new Map<string, ReturnType<BlogUserEntity['toPOJO']>>();

  public async findById(id: string): Promise<BlogUserEntity | null> {
    const foundUser = this.entities.get(id);
    if (!foundUser) {
      return null;
    }
    return new BlogUserEntity(foundUser);
  }

  public async findByEmail(email: string): Promise<BlogUserEntity | null> {
    const entities = Array.from(this.entities.values());
    const foundUser = entities.find((user) => user.email === email);
    if (!foundUser) {
      return null;
    }
    return new BlogUserEntity(foundUser);
  }

  public async save(entity:BlogUserEntity): Promise<BlogUserEntity> {

    if (!entity.id) {
      entity.id = randomUUID();
    }
    this.entities.set(entity.id, entity.toPOJO());
    return entity;
  }

  public async update(id: string, entity: BlogUserEntity): Promise<BlogUserEntity> {
    entity.id = id;
    this.entities.set(id, entity.toPOJO());
    return entity;
  }

  public async deleteById(id: string): Promise<void> {
    this.entities.delete(id);
  }
}
