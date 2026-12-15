import { ConfigService } from '@nestjs/config';
import { MongooseModuleAsyncOptions } from '@nestjs/mongoose';

export function getMongooseOptions(optionSpace: string): MongooseModuleAsyncOptions {
  return {
    useFactory: async (config: ConfigService) => {
      const username = config.get<string>(`${optionSpace}.user`);
      const password = config.get<string>(`${optionSpace}.password`);
      const host = config.get<string>(`${optionSpace}.host`);
      const port = config.get<number>(`${optionSpace}.port`);
      const databaseName = config.get<string>(`${optionSpace}.name`);
      const authDatabase = config.get<string>(`${optionSpace}.authBase`);

      return {
        uri: `mongodb://${username}:${password}@${host}:${port}/${databaseName}?authSource=${authDatabase}`,
      };
    },
    inject: [ConfigService],
  };
}
