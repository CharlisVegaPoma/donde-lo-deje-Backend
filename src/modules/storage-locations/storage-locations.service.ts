// src/modules/storage-locations/storage-locations.service.ts
import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { StorageLocation } from './entities/storage-location.entity';
import { CreateStorageLocationDto } from './dto/create-storage-location.dto';
import { UpdateStorageLocationDto } from './dto/update-storage-location.dto';

@Injectable()
export class StorageLocationsService {
    constructor(
        @InjectRepository(StorageLocation)
        private readonly repository: Repository<StorageLocation>,
    ) { }

    async findAll(userId: number): Promise<StorageLocation[]> {
        return this.repository.find({ where: { userId }, order: { name: 'ASC' } });
    }

    async findOne(id: number, userId: number): Promise<StorageLocation> {
        const loc = await this.repository.findOne({ where: { id, userId } });
        if (!loc) { throw new NotFoundException('Ubicación no encontrada'); }
        return loc;
    }

    async create(userId: number, dto: CreateStorageLocationDto): Promise<StorageLocation> {
        const exists = await this.repository.findOne({ where: { userId, name: dto.name } });
        if (exists) { throw new ConflictException('Ya existe una ubicación con ese nombre'); }
        return this.repository.save(this.repository.create({ ...dto, userId }));
    }

    async update(id: number, userId: number, dto: UpdateStorageLocationDto): Promise<StorageLocation> {
        const loc = await this.findOne(id, userId);
        Object.assign(loc, dto);
        return this.repository.save(loc);
    }

    async remove(id: number, userId: number): Promise<void> {
        const loc = await this.findOne(id, userId);
        await this.repository.remove(loc);
    }
} 