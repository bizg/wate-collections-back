import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn, Index } from 'typeorm';
import { User } from './User';
export type WasteType = 'plastic' | 'paper' | 'glass' | 'organic' | 'e-waste' | 'other';
export type Frequency = 'unique' | 'daily' | 'weekly' | 'biweekly' | 'monthly';
@Entity('waste_requests')
export class WasteRequest {
  
  @PrimaryGeneratedColumn('increment') id!: number; 
  
  @Index() 
  @ManyToOne(() => User, (user) => user.wasteRequests, { eager: false, onDelete: 'CASCADE' }) user!: User; 
  
  @Column({ name: 'waste_type', type: 'varchar', length: 30 }) wasteType!: WasteType;
  
  @Column({ name: 'estimated_weight', type: 'decimal', precision: 10, scale: 2 }) estimatedWeight!: string;

  @Column({ name: 'frequency', type: 'varchar', length: 30 }) frequency!: Frequency;
  
  @Column({ name: 'preferred_pickup_date', type: 'datetime' }) preferredPickupDate!: Date;

  @Column({ name: 'next_pickup_date', type: 'datetime' }) nextPickupDate!: Date | null;
  
  @Column({ name: 'pickup_address', type: 'varchar', length: 255 }) pickupAddress!: string;
  
  @Column({ name: 'additional_notes', type: 'text', nullable: true }) additionalNotes?: string | null;
  
  @CreateDateColumn({ name: 'created_at' }) createdAt!: Date;
  
  @UpdateDateColumn({ name: 'updated_at' }) updatedAt!: Date;
}