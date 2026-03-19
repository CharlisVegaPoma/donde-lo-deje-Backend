// src/modules/storage-locations/dto/update-storage-location.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateStorageLocationDto } from './create-storage-location.dto';

export class UpdateStorageLocationDto extends PartialType(CreateStorageLocationDto) { }