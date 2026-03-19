// src/modules/medicines/medicines.controller.ts
import {
    Controller, Get, Post, Put, Delete,
    Body, Param, UseGuards, Request,
} from '@nestjs/common';
import { MedicinesService } from './medicines.service';
import { CreateMedicineDto } from './dto/create-medicine.dto';
import { UpdateMedicineDto } from './dto/update-medicine.dto';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard';

@Controller('medicines')
@UseGuards(JwtAuthGuard)
export class MedicinesController {
    constructor(private readonly medicinesService: MedicinesService) { }

    // GET /api/medicines
    @Get()
    findAll(@Request() req) {
        return this.medicinesService.findAll(req.user.id);
    }

    // GET /api/medicines/:id
    @Get(':id')
    findOne(@Param('id') id: string, @Request() req) {
        return this.medicinesService.findOne(+id, req.user.id);
    }

    // POST /api/medicines
    @Post()
    create(@Body() createMedicineDto: CreateMedicineDto, @Request() req) {
        return this.medicinesService.create(req.user.id, createMedicineDto);
    }

    // PUT /api/medicines/:id
    @Put(':id')
    update(
        @Param('id') id: string,
        @Body() updateMedicineDto: UpdateMedicineDto,
        @Request() req,
    ) {
        return this.medicinesService.update(+id, req.user.id, updateMedicineDto);
    }

    // DELETE /api/medicines/:id
    @Delete(':id')
    remove(@Param('id') id: string, @Request() req) {
        return this.medicinesService.remove(+id, req.user.id);
    }
}