import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BlogUserEntity } from './blog-user.entity';
import { BlogUserModel } from './blog-user.model';

@Injectable()
export class BlogUserRepository {
  constructor(
    @InjectModel(BlogUserModel.name) private readonly blogUserModel: Model<BlogUserModel>
  ) {}

  public async findById(id: string): Promise<BlogUserEntity | null> {
    const document = await this.blogUserModel.findById(id).exec();
    return document ? BlogUserEntity.fromObject(document.toObject()) : null;
  }

  public async findByEmail(email: string): Promise<BlogUserEntity | null> {
    const document = await this.blogUserModel.findOne({ email }).exec();
    return document ? BlogUserEntity.fromObject(document.toObject()) : null;
  }

  public async save(entity:BlogUserEntity): Promise<BlogUserEntity> {
    const newEntity = new this.blogUserModel(entity.toPOJO());
    await newEntity.save();
    entity.id = newEntity._id.toString();
    return entity;
  }
}
