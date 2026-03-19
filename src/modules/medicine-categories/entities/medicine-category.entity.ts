// src/modules/medicine-categories/entities/medicine-category.entity.ts
import {
    Entity, PrimaryGeneratedColumn, Column,
    CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';

@Entity('medicine_categories')
export class MedicineCategory {
    @PrimaryGeneratedColumn({ unsigned: true })
    id: number;

    @Column({ name: 'user_id', unsigned: true })
    userId: number;

    @Column({ length: 100 })
    name: string;

    @Column({ length: 255, nullable: true })
    description: string;

    @Column({ length: 50, nullable: true })
    icon: string;

    @Column({ length: 7, nullable: true })
    color: string;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;

    @ManyToOne(() => User, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'user_id' })
    user: User;
}