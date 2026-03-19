// src/modules/items/dto/create-item.dto.ts
import {
    IsString, IsNotEmpty, IsOptional, IsNumber, Min,
} from 'class-validator';

export class CreateItemDto {
    @IsString()
    @IsNotEmpty({ message: 'El nombre es obligatorio' })
    name: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsNumber()
    @Min(1)
    @IsOptional()
    quantity?: number;

    @IsNumber()
    @IsOptional()
    categoryId?: number;

    @IsNumber()
    @IsOptional()
    locationId?: number;

    @IsString()
    @IsOptional()
    barcode?: string;

    @IsString()
    @IsOptional()
    purchaseDate?: string;

    @IsNumber()
    @IsOptional()
    purchasePrice?: number;

    @IsString()
    @IsOptional()
    notes?: string;


}