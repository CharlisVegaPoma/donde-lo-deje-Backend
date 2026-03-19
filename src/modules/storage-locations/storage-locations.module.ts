// src/modules/storage-locations/storage-locations.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StorageLocation } from './entities/storage-location.entity';
import { StorageLocationsService } from './storage-locations.service';
import { StorageLocationsController } from './storage-locations.controller';

@Module({
    imports: [TypeOrmModule.forFeature([StorageLocation])],
    controllers: [StorageLocationsController],
    providers: [StorageLocationsService],
    exports: [StorageLocationsService],
})
export class StorageLocationsModule { }