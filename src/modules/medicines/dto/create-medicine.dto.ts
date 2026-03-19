// src/modules/medicines/dto/create-medicine.dto.ts
import {
    IsString, IsNotEmpty, IsOptional, IsNumber,
    IsBoolean, IsEnum, Min, IsDateString,
} from 'class-validator';

export class CreateMedicineDto {
    @IsString()
    @IsNotEmpty({ message: 'El nombre es obligatorio' })
    name: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsString()
    @IsOptional()
    dosage?: string;

    @IsEnum(['tableta', 'cápsula', 'jarabe', 'crema', 'inyección', 'gotas', 'sobre', 'otro'])
    @IsOptional()
    dosageForm?: string;

    @IsNumber()
    @Min(1)
    @IsOptional()
    quantity?: number;

    @IsString()
    @IsOptional()
    quantityUnit?: string;

    @IsDateString({}, { message: 'Fecha de vencimiento inválida' })
    @IsNotEmpty({ message: 'La fecha de vencimiento es obligatoria' })
    expirationDate: string;

    @IsString()
    @IsOptional()
    purchaseDate?: string;

    @IsNumber()
    @IsOptional()
    purchasePrice?: number;

    @IsString()
    @IsOptional()
    barcode?: string;

    @IsBoolean()
    @IsOptional()
    prescriptionRequired?: boolean;

    @IsString()
    @IsOptional()
    notes?: string;

    @IsString()
    @IsOptional()
    photoUrl?: string;

    @IsNumber()
    @IsOptional()
    medicineCategoryId?: number;

    @IsNumber()
    @IsOptional()
    locationId?: number;
}