import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PhotosService } from './photos.service';
import { PhotosController } from './photos.controller';
import { ItemPhoto } from './entities/item-photo.entity';
import { MedicinePhoto } from './entities/medicine-photo.entity';
import { LocationPhoto } from './entities/location-photo.entity';

@Module({
    imports: [TypeOrmModule.forFeature([ItemPhoto, MedicinePhoto, LocationPhoto])],
    controllers: [PhotosController],
    providers: [PhotosService],
    exports: [PhotosService],
})
export class PhotosModule { }