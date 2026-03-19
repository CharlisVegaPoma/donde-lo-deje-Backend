// src/modules/storage-locations/entities/storage-location.entity.ts
import {
    Entity, PrimaryGeneratedColumn, Column,
    CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';

@Entity('storage_locations')
export class StorageLocation {
    @PrimaryGeneratedColumn({ unsigned: true })
    id: number;

    @Column({ name: 'user_id', unsigned: true })
    userId: number;

    @Column({ length: 150 })
    name: string;

    @Column({ length: 255, nullable: true })
    description: string;

    @Column({ name: 'parent_location_id', unsigned: true, nullable: true })
    parentLocationId: number;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;

    @ManyToOne(() => User, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'user_id' })
    user: User;

    @ManyToOne(() => StorageLocation, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'parent_location_id' })
    parentLocation: StorageLocation;
}