import { injectable } from 'tsyringe';
import { Repository } from 'typeorm';
import { AppDataSource } from '../../config/data-source';
import { WasteRequest } from '../../entities/WasteRequest';
import { IWasteRequestRepository } from '../interfaces/IWasteRequestRepository';

@injectable()
export class WasteRequestRepository implements IWasteRequestRepository {

  private repo: Repository<WasteRequest>;

  constructor() {
    this.repo = AppDataSource.getRepository(WasteRequest);
  }

  async create(data: Partial<WasteRequest>): Promise<WasteRequest> {
    const entity = this.repo.create(data);
    return this.repo.save(entity);
  }

  findByIdForUser(id: number, userId: number): Promise<WasteRequest | null> {
    return this.repo.findOne({ where: { id, user: { id: userId } }, relations: ['user'] });
  }

  listForUser(userId: number): Promise<WasteRequest[]> {
    return this.repo.find({ where: { user: { id: userId } }, order: { createdAt: 'DESC' } });
  }

  save(entity: WasteRequest): Promise<WasteRequest> {
    return this.repo.save(entity);
  }

  async remove(entity: WasteRequest): Promise<void> {
    await this.repo.remove(entity);
  }
}