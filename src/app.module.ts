// src/app.module.ts
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { ItemsModule } from './modules/items/items.module';
import { MedicinesModule } from './modules/medicines/medicines.module';
import { CategoriesModule } from './modules/categories/categories.module';
import { MedicineCategoriesModule } from './modules/medicine-categories/medicine-categories.module';
import { StorageLocationsModule } from './modules/storage-locations/storage-locations.module';
import { CommonModule } from './common/common.module';
import { PhotosModule } from './modules/photos/photos.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',

    }),

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_NAME'),
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        synchronize: false,
        // logging: configService.get<string>('NODE_ENV') === 'development',
        logging: ['error'],
        charset: 'utf8mb4',
      }),
    }),

    CommonModule,
    AuthModule,
    UsersModule,
    CategoriesModule,
    MedicineCategoriesModule,
    StorageLocationsModule,
    ItemsModule,
    MedicinesModule,
    PhotosModule,
  ],
})
export class AppModule { }