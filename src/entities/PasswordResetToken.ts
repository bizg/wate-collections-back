import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, Index } from 'typeorm';
import { User } from './User';
@Entity('password_reset_tokens')
export class PasswordResetToken {
  
  @PrimaryGeneratedColumn('increment') id!: number;
  
  @ManyToOne(() => User, (user) => user.resetTokens, { onDelete: 'CASCADE' }) user!: User;
  
  @Column({ name: 'token_hash', type: 'varchar', length: 255 }) tokenHash!: string;
  
  @Index() @Column({ name: 'expires_at', type: 'datetime' }) expiresAt!: Date;
  
  @Column({ name: 'used', type: 'boolean', default: false }) used!: boolean;
  
  @CreateDateColumn({ name: 'created_at' }) createdAt!: Date;
}