// src/modules/items/items.controller.ts
import {
    Controller, Get, Post, Put, Delete,
    Body, Param, UseGuards, Request,
} from '@nestjs/common';
import { ItemsService } from './items.service';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard';

@Controller('items')
@UseGuards(JwtAuthGuard) // Todas las rutas requieren autenticación
export class ItemsController {
    constructor(private readonly itemsService: ItemsService) { }

    // GET /api/items
    @Get()
    findAll(@Request() req) {
        return this.itemsService.findAll(req.user.id);
    }

    // GET /api/items/:id
    @Get(':id')
    findOne(@Param('id') id: string, @Request() req) {
        return this.itemsService.findOne(+id, req.user.id);
    }

    // POST /api/items
    @Post()
    create(@Body() createItemDto: CreateItemDto, @Request() req) {
        return this.itemsService.create(req.user.id, createItemDto);
    }

    // PUT /api/items/:id
    @Put(':id')
    update(
        @Param('id') id: string,
        @Body() updateItemDto: UpdateItemDto,
        @Request() req,
    ) {
        return this.itemsService.update(+id, req.user.id, updateItemDto);
    }

    // DELETE /api/items/:id
    @Delete(':id')
    remove(@Param('id') id: string, @Request() req) {
        return this.itemsService.remove(+id, req.user.id);
    }
}