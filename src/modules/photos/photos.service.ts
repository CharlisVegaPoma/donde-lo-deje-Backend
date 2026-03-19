import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ItemPhoto } from './entities/item-photo.entity';
import { MedicinePhoto } from './entities/medicine-photo.entity';
import { LocationPhoto } from './entities/location-photo.entity';
import { UploadService } from '../../common/upload.service';

@Injectable()
export class PhotosService {
    constructor(
        @InjectRepository(ItemPhoto)
        private readonly itemPhotosRepo: Repository<ItemPhoto>,
        @InjectRepository(MedicinePhoto)
        private readonly medicinePhotosRepo: Repository<MedicinePhoto>,
        @InjectRepository(LocationPhoto)
        private readonly locationPhotosRepo: Repository<LocationPhoto>,
        private readonly uploadService: UploadService,
    ) { }

    // ── ITEMS ──
    async getItemPhotos(itemId: number): Promise<ItemPhoto[]> {
        return this.itemPhotosRepo.find({
            where: { itemId },
            order: { isPrimary: 'DESC', createdAt: 'ASC' },
        });
    }

    async addItemPhoto(itemId: number, base64: string, isPrimary: boolean = false): Promise<ItemPhoto> {
        const photoUrl = this.uploadService.saveBase64Image(base64, 'items');
        if (isPrimary) {
            await this.itemPhotosRepo.update({ itemId }, { isPrimary: false });
        }
        const photo = this.itemPhotosRepo.create({ itemId, photoUrl, isPrimary });
        return this.itemPhotosRepo.save(photo);
    }

    async deleteItemPhoto(id: number): Promise<void> {
        const photo = await this.itemPhotosRepo.findOne({ where: { id } });
        if (!photo) { throw new NotFoundException('Foto no encontrada'); }
        this.uploadService.deleteFile(photo.photoUrl);
        await this.itemPhotosRepo.remove(photo);
    }

    async setItemPrimaryPhoto(id: number, itemId: number): Promise<void> {
        await this.itemPhotosRepo.update({ itemId }, { isPrimary: false });
        await this.itemPhotosRepo.update({ id }, { isPrimary: true });
    }

    // ── MEDICINES ──
    async getMedicinePhotos(medicineId: number): Promise<MedicinePhoto[]> {
        return this.medicinePhotosRepo.find({
            where: { medicineId },
            order: { isPrimary: 'DESC', createdAt: 'ASC' },
        });
    }

    async addMedicinePhoto(medicineId: number, base64: string, isPrimary: boolean = false): Promise<MedicinePhoto> {
        const photoUrl = this.uploadService.saveBase64Image(base64, 'medicines');
        if (isPrimary) {
            await this.medicinePhotosRepo.update({ medicineId }, { isPrimary: false });
        }
        const photo = this.medicinePhotosRepo.create({ medicineId, photoUrl, isPrimary });
        return this.medicinePhotosRepo.save(photo);
    }

    async deleteMedicinePhoto(id: number): Promise<void> {
        const photo = await this.medicinePhotosRepo.findOne({ where: { id } });
        if (!photo) { throw new NotFoundException('Foto no encontrada'); }
        this.uploadService.deleteFile(photo.photoUrl);
        await this.medicinePhotosRepo.remove(photo);
    }

    async setMedicinePrimaryPhoto(id: number, medicineId: number): Promise<void> {
        await this.medicinePhotosRepo.update({ medicineId }, { isPrimary: false });
        await this.medicinePhotosRepo.update({ id }, { isPrimary: true });
    }

    // ── LOCATIONS ──
    async getLocationPhotos(locationId: number): Promise<LocationPhoto[]> {
        return this.locationPhotosRepo.find({
            where: { locationId },
            order: { isPrimary: 'DESC', createdAt: 'ASC' },
        });
    }

    async addLocationPhoto(locationId: number, base64: string, isPrimary: boolean = false): Promise<LocationPhoto> {
        const photoUrl = this.uploadService.saveBase64Image(base64, 'locations');
        if (isPrimary) {
            await this.locationPhotosRepo.update({ locationId }, { isPrimary: false });
        }
        const photo = this.locationPhotosRepo.create({ locationId, photoUrl, isPrimary });
        return this.locationPhotosRepo.save(photo);
    }

    async deleteLocationPhoto(id: number): Promise<void> {
        const photo = await this.locationPhotosRepo.findOne({ where: { id } });
        if (!photo) { throw new NotFoundException('Foto no encontrada'); }
        this.uploadService.deleteFile(photo.photoUrl);
        await this.locationPhotosRepo.remove(photo);
    }

    async setLocationPrimaryPhoto(id: number, locationId: number): Promise<void> {
        await this.locationPhotosRepo.update({ locationId }, { isPrimary: false });
        await this.locationPhotosRepo.update({ id }, { isPrimary: true });
    }
}