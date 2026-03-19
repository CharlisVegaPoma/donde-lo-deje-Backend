// src/modules/medicine-categories/medicine-categories.controller.ts
import {
    Controller, Get, Post, Put, Delete,
    Body, Param, UseGuards, Request,
} from '@nestjs/common';
import { MedicineCategoriesService } from './medicine-categories.service';
import { CreateMedicineCategoryDto } from './dto/create-medicine-category.dto';
import { UpdateMedicineCategoryDto } from './dto/update-medicine-category.dto';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard';

@Controller('medicine-categories')
@UseGuards(JwtAuthGuard)
export class MedicineCategoriesController {
    constructor(private readonly service: MedicineCategoriesService) { }

    @Get()
    findAll(@Request() req) { return this.service.findAll(req.user.id); }

    @Get(':id')
    findOne(@Param('id') id: string, @Request() req) { return this.service.findOne(+id, req.user.id); }

    @Post()
    create(@Body() dto: CreateMedicineCategoryDto, @Request() req) { return this.service.create(req.user.id, dto); }

    @Put(':id')
    update(@Param('id') id: string, @Body() dto: UpdateMedicineCategoryDto, @Request() req) { return this.service.update(+id, req.user.id, dto); }

    @Delete(':id')
    remove(@Param('id') id: string, @Request() req) { return this.service.remove(+id, req.user.id); }
}