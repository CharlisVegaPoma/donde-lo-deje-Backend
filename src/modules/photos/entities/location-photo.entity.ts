import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { StorageLocation } from '../../storage-locations/entities/storage-location.entity';

@Entity('storage_location_photos')
export class LocationPhoto {
    @PrimaryGeneratedColumn({ unsigned: true })
    id: number;

    @Column({ name: 'location_id', unsigned: true })
    locationId: number;

    @Column({ name: 'photo_url', length: 500 })
    photoUrl: string;

    @Column({ name: 'is_primary', default: false })
    isPrimary: boolean;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @ManyToOne(() => StorageLocation, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'location_id' })
    location: StorageLocation;
}