// src/modules/medicines/entities/medicine.entity.ts
import {
    Entity, PrimaryGeneratedColumn, Column,
    CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, OneToMany
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { MedicinePhoto } from '../../photos/entities/medicine-photo.entity';
@Entity('medicines')
export class Medicine {
    @PrimaryGeneratedColumn({ unsigned: true })
    id: number;

    @Column({ name: 'user_id', unsigned: true })
    userId: number;

    @Column({ name: 'medicine_category_id', unsigned: true, nullable: true })
    medicineCategoryId: number;

    @Column({ name: 'location_id', unsigned: true, nullable: true })
    locationId: number;

    @Column({ length: 200 })
    name: string;

    @Column({ type: 'text', nullable: true })
    description: string;

    @Column({ length: 100, nullable: true })
    dosage: string;

    @Column({
        name: 'dosage_form',
        type: 'enum',
        enum: ['tableta', 'cápsula', 'jarabe', 'crema', 'inyección', 'gotas', 'sobre', 'otro'],
        default: 'tableta',
    })
    dosageForm: string;

    @Column({ unsigned: true, default: 1 })
    quantity: number;

    @Column({ name: 'quantity_unit', length: 50, nullable: true })
    quantityUnit: string;

    @Column({ name: 'expiration_date', type: 'date' })
    expirationDate: Date;

    @Column({ name: 'purchase_date', type: 'date', nullable: true })
    purchaseDate: Date;

    @Column({ name: 'purchase_price', type: 'decimal', precision: 10, scale: 2, nullable: true })
    purchasePrice: number;

    @Column({ length: 100, nullable: true })
    barcode: string;

    @Column({ name: 'prescription_required', default: false })
    prescriptionRequired: boolean;

    @Column({ type: 'text', nullable: true })
    notes: string;

    @Column({ name: 'photo_url', length: 500, nullable: true })
    photoUrl: string;

    @Column({ name: 'is_active', default: true })
    isActive: boolean;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;

    @ManyToOne(() => User, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'user_id' })
    user: User;
    @OneToMany(() => MedicinePhoto, (photo) => photo.medicine)
    photos: MedicinePhoto[];
}