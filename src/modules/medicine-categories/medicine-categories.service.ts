// src/modules/medicine-categories/medicine-categories.service.ts
import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MedicineCategory } from './entities/medicine-category.entity';
import { CreateMedicineCategoryDto } from './dto/create-medicine-category.dto';
import { UpdateMedicineCategoryDto } from './dto/update-medicine-category.dto';

@Injectable()
export class MedicineCategoriesService {
    constructor(
        @InjectRepository(MedicineCategory)
        private readonly repository: Repository<MedicineCategory>,
    ) { }

    async findAll(userId: number): Promise<MedicineCategory[]> {
        return this.repository.find({ where: { userId }, order: { name: 'ASC' } });
    }

    async findOne(id: number, userId: number): Promise<MedicineCategory> {
        const cat = await this.repository.findOne({ where: { id, userId } });
        if (!cat) { throw new NotFoundException('Categoría no encontrada'); }
        return cat;
    }

    async create(userId: number, dto: CreateMedicineCategoryDto): Promise<MedicineCategory> {
        const exists = await this.repository.findOne({ where: { userId, name: dto.name } });
        if (exists) { throw new ConflictException('Ya existe una categoría con ese nombre'); }
        return this.repository.save(this.repository.create({ ...dto, userId }));
    }

    async update(id: number, userId: number, dto: UpdateMedicineCategoryDto): Promise<MedicineCategory> {
        const cat = await this.findOne(id, userId);
        Object.assign(cat, dto);
        return this.repository.save(cat);
    }

    async remove(id: number, userId: number): Promise<void> {
        const cat = await this.findOne(id, userId);
        await this.repository.remove(cat);
    }
}