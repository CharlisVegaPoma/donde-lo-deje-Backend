// src/modules/storage-locations/storage-locations.controller.ts
import {
    Controller, Get, Post, Put, Delete,
    Body, Param, UseGuards, Request,
} from '@nestjs/common';
import { StorageLocationsService } from './storage-locations.service';
import { CreateStorageLocationDto } from './dto/create-storage-location.dto';
import { UpdateStorageLocationDto } from './dto/update-storage-location.dto';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard';

@Controller('storage-locations')
@UseGuards(JwtAuthGuard)
export class StorageLocationsController {
    constructor(private readonly service: StorageLocationsService) { }

    @Get()
    findAll(@Request() req) { return this.service.findAll(req.user.id); }

    @Get(':id')
    findOne(@Param('id') id: string, @Request() req) { return this.service.findOne(+id, req.user.id); }

    @Post()
    create(@Body() dto: CreateStorageLocationDto, @Request() req) { return this.service.create(req.user.id, dto); }

    @Put(':id')
    update(@Param('id') id: string, @Body() dto: UpdateStorageLocationDto, @Request() req) { return this.service.update(+id, req.user.id, dto); }

    @Delete(':id')
    remove(@Param('id') id: string, @Request() req) { return this.service.remove(+id, req.user.id); }
}