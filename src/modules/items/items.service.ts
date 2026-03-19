// src/modules/items/items.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Item } from './entities/item.entity';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';


@Injectable()
export class ItemsService {
    constructor(
        @InjectRepository(Item)
        private readonly itemsRepository: Repository<Item>,

    ) { }

    async findAll(userId: number): Promise<Item[]> {
        return this.itemsRepository.find({
            where: { userId, isActive: true },
            order: { createdAt: 'DESC' },
            relations: ['photos'],
        });
    }

    async findOne(id: number, userId: number): Promise<Item> {
        const item = await this.itemsRepository.findOne({
            where: { id, userId, isActive: true },
            relations: ['photos'],
        });
        if (!item) {
            throw new NotFoundException('Objeto no encontrado');
        }
        return item;
    }

    async create(userId: number, createItemDto: CreateItemDto): Promise<Item> {
        const item = this.itemsRepository.create({
            ...createItemDto,
            userId,
        });
        return this.itemsRepository.save(item);
    }

    async update(id: number, userId: number, updateItemDto: UpdateItemDto): Promise<Item> {
        const item = await this.findOne(id, userId);
        Object.assign(item, updateItemDto);
        return this.itemsRepository.save(item);
    }

    async remove(id: number, userId: number): Promise<void> {
        const item = await this.findOne(id, userId);
        item.isActive = false;
        await this.itemsRepository.save(item);
    }
}