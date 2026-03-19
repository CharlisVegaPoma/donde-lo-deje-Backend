// src/modules/medicines/medicines.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Medicine } from './entities/medicine.entity';
import { CreateMedicineDto } from './dto/create-medicine.dto';
import { UpdateMedicineDto } from './dto/update-medicine.dto';

@Injectable()
export class MedicinesService {
    constructor(
        @InjectRepository(Medicine)
        private readonly medicinesRepository: Repository<Medicine>,
    ) { }

    // Obtener todas las medicinas del usuario
    async findAll(userId: number): Promise<Medicine[]> {
        return this.medicinesRepository.find({
            where: { userId, isActive: true },
            order: { expirationDate: 'ASC' },
            relations: ['photos'],
        });
    }

    // Obtener una medicina por ID
    async findOne(id: number, userId: number): Promise<Medicine> {
        const medicine = await this.medicinesRepository.findOne({
            where: { id, userId, isActive: true },
            relations: ['photos'],
        });
        if (!medicine) {
            throw new NotFoundException('Medicina no encontrada');
        }
        return medicine;
    }
    // Crear una medicina
    async create(userId: number, createMedicineDto: CreateMedicineDto): Promise<Medicine> {
        const medicine = this.medicinesRepository.create({
            ...createMedicineDto,
            userId,
        });
        return this.medicinesRepository.save(medicine);
    }

    // Actualizar una medicina
    async update(id: number, userId: number, updateMedicineDto: UpdateMedicineDto): Promise<Medicine> {
        const medicine = await this.findOne(id, userId);
        Object.assign(medicine, updateMedicineDto);
        return this.medicinesRepository.save(medicine);
    }

    // Eliminar una medicina (soft delete)
    async remove(id: number, userId: number): Promise<void> {
        const medicine = await this.findOne(id, userId);
        medicine.isActive = false;
        await this.medicinesRepository.save(medicine);
    }
}