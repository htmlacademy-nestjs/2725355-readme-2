import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { BlogUserModule } from './blog-user/blog-user.module';
import { AuthenticationModule } from './authentication/authentication.module';
import mongoConfig from './config/mongo.config';
import { getMongooseOptions } from './config/get-mongoose-options';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      load: [mongoConfig],
      envFilePath: 'apps/users/users.env',
    }),
    MongooseModule.forRootAsync(getMongooseOptions('db')),
    BlogUserModule,
    AuthenticationModule,
  ],
})
export class AppModule {}
