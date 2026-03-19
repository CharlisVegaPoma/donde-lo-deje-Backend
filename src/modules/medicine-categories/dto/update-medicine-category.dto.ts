// src/modules/medicine-categories/dto/update-medicine-category.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateMedicineCategoryDto } from './create-medicine-category.dto';

export class UpdateMedicineCategoryDto extends PartialType(CreateMedicineCategoryDto) { }