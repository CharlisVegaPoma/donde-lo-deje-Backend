// src/modules/items/entities/item.entity.ts
import {
    Entity, PrimaryGeneratedColumn, Column,
    CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, OneToMany
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { ItemPhoto } from '../../photos/entities/item-photo.entity';
@Entity('items')
export class Item {
    @PrimaryGeneratedColumn({ unsigned: true })
    id: number;

    @Column({ name: 'user_id', unsigned: true })
    userId: number;

    @Column({ name: 'category_id', unsigned: true, nullable: true })
    categoryId: number;

    @Column({ name: 'location_id', unsigned: true, nullable: true })
    locationId: number;

    @Column({ length: 200 })
    name: string;

    @Column({ type: 'text', nullable: true })
    description: string;

    @Column({ unsigned: true, default: 1 })
    quantity: number;

    @Column({ length: 100, nullable: true })
    barcode: string;

    @Column({ name: 'purchase_date', type: 'date', nullable: true })
    purchaseDate: Date;

    @Column({ name: 'purchase_price', type: 'decimal', precision: 10, scale: 2, nullable: true })
    purchasePrice: number;

    @Column({ type: 'text', nullable: true })
    notes: string;

    @Column({ name: 'is_active', default: true })
    isActive: boolean;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;

    @ManyToOne(() => User, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'user_id' })
    user: User;
    @OneToMany(() => ItemPhoto, (photo) => photo.item)
    photos: ItemPhoto[];
}