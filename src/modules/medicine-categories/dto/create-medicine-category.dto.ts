// src/modules/medicine-categories/dto/create-medicine-category.dto.ts
import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateMedicineCategoryDto {
    @IsString()
    @IsNotEmpty({ message: 'El nombre es obligatorio' })
    name: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsString()
    @IsOptional()
    icon?: string;

    @IsString()
    @IsOptional()
    color?: string;
}