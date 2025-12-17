import { Module } from '@nestjs/common';
// import { ConfigModule, ConfigService } from '@nestjs/config';
import { CacheModule } from '@nestjs/cache-manager';
// import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    // ConfigModule.forRoot({
    //   isGlobal: true,
    // }),
    CacheModule.register({
      ttl: 5 * 60 * 1000,
    }),
    // TypeOrmModule.forRootAsync({
    //   imports: [ConfigModule],
    //   inject: [ConfigService],
    //   useFactory: (config: ConfigService) => ({
    //     type: 'mysql',
    //     host: config.get('DB_HOST'),
    //     port: config.get<number>('DB_PORT'),
    //     username: config.get('DB_USERNAME'),
    //     password: config.get('DB_PASSWORD'),
    //     database: config.get('DB_DATABASE'),
    //     autoLoadEntities: true,
    //     synchronize: config.get<boolean>('DB_SYNCHRONIZE') || false,
    //     logging: true,
    //   }),
    // }),
  ],
})
export class AppModule {}
