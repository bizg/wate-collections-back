import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany, Index } from 'typeorm';
import { WasteRequest } from './WasteRequest';
import { PasswordResetToken } from './PasswordResetToken';

@Entity('users')
export class User {
  
  @PrimaryGeneratedColumn('increment') id!: number;
  
  @Column({ name: 'full_name', type: 'varchar', length: 150 }) fullName!: string;
  
  @Index({ unique: true }) @Column({ type: 'varchar', length: 180 }) email!: string;
  
  @Column({ name: 'password_hash', type: 'varchar', length: 255 }) passwordHash!: string;
  
  @OneToMany(() => WasteRequest, (wr) => wr.user) wasteRequests!: WasteRequest[];
  
  @OneToMany(() => PasswordResetToken, (t) => t.user) resetTokens!: PasswordResetToken[];
  
  @CreateDateColumn({ name: 'created_at' }) createdAt!: Date;
  
  @UpdateDateColumn({ name: 'updated_at' }) updatedAt!: Date;
}