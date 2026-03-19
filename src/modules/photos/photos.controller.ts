import { Controller, Get, Post, Delete, Put, Param, Body, UseGuards, ParseIntPipe } from '@nestjs/common';
import { PhotosService } from './photos.service';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard';

@Controller()
@UseGuards(JwtAuthGuard)
export class PhotosController {
    constructor(private readonly photosService: PhotosService) { }

    // ── ITEMS ──
    @Get('items/:itemId/photos')
    getItemPhotos(@Param('itemId', ParseIntPipe) itemId: number) {
        return this.photosService.getItemPhotos(itemId);
    }

    @Post('items/:itemId/photos')
    addItemPhoto(
        @Param('itemId', ParseIntPipe) itemId: number,
        @Body() body: { photoBase64: string; isPrimary?: boolean },
    ) {
        return this.photosService.addItemPhoto(itemId, body.photoBase64, body.isPrimary);
    }

    @Delete('photos/items/:id')
    deleteItemPhoto(@Param('id', ParseIntPipe) id: number) {
        return this.photosService.deleteItemPhoto(id);
    }

    @Put('photos/items/:id/primary')
    setItemPrimary(@Param('id', ParseIntPipe) id: number, @Body() body: { itemId: number }) {
        return this.photosService.setItemPrimaryPhoto(id, body.itemId);
    }

    // ── MEDICINES ──
    @Get('medicines/:medicineId/photos')
    getMedicinePhotos(@Param('medicineId', ParseIntPipe) medicineId: number) {
        return this.photosService.getMedicinePhotos(medicineId);
    }

    @Post('medicines/:medicineId/photos')
    addMedicinePhoto(
        @Param('medicineId', ParseIntPipe) medicineId: number,
        @Body() body: { photoBase64: string; isPrimary?: boolean },
    ) {
        return this.photosService.addMedicinePhoto(medicineId, body.photoBase64, body.isPrimary);
    }

    @Delete('photos/medicines/:id')
    deleteMedicinePhoto(@Param('id', ParseIntPipe) id: number) {
        return this.photosService.deleteMedicinePhoto(id);
    }

    @Put('photos/medicines/:id/primary')
    setMedicinePrimary(@Param('id', ParseIntPipe) id: number, @Body() body: { medicineId: number }) {
        return this.photosService.setMedicinePrimaryPhoto(id, body.medicineId);
    }

    // ── LOCATIONS ──
    @Get('storage-locations/:locationId/photos')
    getLocationPhotos(@Param('locationId', ParseIntPipe) locationId: number) {
        return this.photosService.getLocationPhotos(locationId);
    }

    @Post('storage-locations/:locationId/photos')
    addLocationPhoto(
        @Param('locationId', ParseIntPipe) locationId: number,
        @Body() body: { photoBase64: string; isPrimary?: boolean },
    ) {
        return this.photosService.addLocationPhoto(locationId, body.photoBase64, body.isPrimary);
    }

    @Delete('photos/locations/:id')
    deleteLocationPhoto(@Param('id', ParseIntPipe) id: number) {
        return this.photosService.deleteLocationPhoto(id);
    }

    @Put('photos/locations/:id/primary')
    setLocationPrimary(@Param('id', ParseIntPipe) id: number, @Body() body: { locationId: number }) {
        return this.photosService.setLocationPrimaryPhoto(id, body.locationId);
    }
}