import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Medicine } from '../../medicines/entities/medicine.entity';

@Entity('medicine_photos')
export class MedicinePhoto {
    @PrimaryGeneratedColumn({ unsigned: true })
    id: number;

    @Column({ name: 'medicine_id', unsigned: true })
    medicineId: number;

    @Column({ name: 'photo_url', length: 500 })
    photoUrl: string;

    @Column({ name: 'is_primary', default: false })
    isPrimary: boolean;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @ManyToOne(() => Medicine, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'medicine_id' })
    medicine: Medicine;
}