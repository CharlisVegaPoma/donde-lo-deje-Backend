import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Item } from '../../items/entities/item.entity';

@Entity('item_photos')
export class ItemPhoto {
    @PrimaryGeneratedColumn({ unsigned: true })
    id: number;

    @Column({ name: 'item_id', unsigned: true })
    itemId: number;

    @Column({ name: 'photo_url', length: 500 })
    photoUrl: string;

    @Column({ name: 'is_primary', default: false })
    isPrimary: boolean;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @ManyToOne(() => Item, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'item_id' })
    item: Item;
}