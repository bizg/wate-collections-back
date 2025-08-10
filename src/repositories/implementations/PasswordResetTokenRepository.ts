import { injectable } from 'tsyringe';
import { Repository, MoreThan } from 'typeorm';
import { AppDataSource } from '../../config/data-source';
import { PasswordResetToken } from '../../entities/PasswordResetToken';
import { IPasswordResetTokenRepository } from '../interfaces/IPasswordResetTokenRepository';
import { User } from '../../entities/User';

@injectable()
export class PasswordResetTokenRepository implements IPasswordResetTokenRepository {

  private repo: Repository<PasswordResetToken>;

  constructor() {
    this.repo = AppDataSource.getRepository(PasswordResetToken);
  }
  
  async createForUser(user: User, tokenHash: string, expiresAt: Date): Promise<PasswordResetToken> {
    const entity = this.repo.create({ user, tokenHash, expiresAt, used: false });
    return this.repo.save(entity);
  }

  findValidByHash(tokenHash: string): Promise<PasswordResetToken | null> {
    return this.repo.findOne({ where: { tokenHash, used: false, expiresAt: MoreThan(new Date()) }, relations: ['user'] });
  }

  async markUsed(token: PasswordResetToken): Promise<void> {
    token.used = true;
    await this.repo.save(token);
  }
}