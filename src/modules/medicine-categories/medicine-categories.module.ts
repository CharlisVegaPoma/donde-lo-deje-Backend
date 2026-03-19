// src/modules/medicine-categories/medicine-categories.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MedicineCategory } from './entities/medicine-category.entity';
import { MedicineCategoriesService } from './medicine-categories.service';
import { MedicineCategoriesController } from './medicine-categories.controller';

@Module({
    imports: [TypeOrmModule.forFeature([MedicineCategory])],
    controllers: [MedicineCategoriesController],
    providers: [MedicineCategoriesService],
    exports: [MedicineCategoriesService],
})
export class MedicineCategoriesModule { }