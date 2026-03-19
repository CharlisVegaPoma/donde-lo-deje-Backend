// src/modules/categories/categories.service.ts
import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './entities/category.entity';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoriesService {
    constructor(
        @InjectRepository(Category)
        private readonly categoriesRepository: Repository<Category>,
    ) { }

    async findAll(userId: number): Promise<Category[]> {
        return this.categoriesRepository.find({
            where: { userId },
            order: { name: 'ASC' },
        });
    }

    async findOne(id: number, userId: number): Promise<Category> {
        const category = await this.categoriesRepository.findOne({
            where: { id, userId },
        });
        if (!category) {
            throw new NotFoundException('Categoría no encontrada');
        }
        return category;
    }

    async create(userId: number, dto: CreateCategoryDto): Promise<Category> {
        const exists = await this.categoriesRepository.findOne({
            where: { userId, name: dto.name },
        });
        if (exists) {
            throw new ConflictException('Ya existe una categoría con ese nombre');
        }
        const category = this.categoriesRepository.create({ ...dto, userId });
        return this.categoriesRepository.save(category);
    }

    async update(id: number, userId: number, dto: UpdateCategoryDto): Promise<Category> {
        const category = await this.findOne(id, userId);
        Object.assign(category, dto);
        return this.categoriesRepository.save(category);
    }

    async remove(id: number, userId: number): Promise<void> {
        const category = await this.findOne(id, userId);
        await this.categoriesRepository.remove(category);
    }
}