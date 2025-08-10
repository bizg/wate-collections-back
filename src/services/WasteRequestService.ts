import { inject, injectable } from 'tsyringe';
import { IWasteRequestRepository } from '../repositories/interfaces/IWasteRequestRepository';
import { DI } from '../constants/di';
import { AppError } from '../utils/AppError';
@injectable()
export class WasteRequestService {

  constructor(@inject(DI.repositories.WasteRequest) private repo: IWasteRequestRepository) { }

  createForUser(userId: number, data: any) {
    return this.repo.create({ ...data, user: { id: userId } as any });
  }

  async getOne(userId: number, id: number) {
    const entity = await this.repo.findByIdForUser(id, userId);
    if (!entity)
      throw new AppError('recurso no encontrado', 404); return entity;
  }

  list(userId: number) {
    return this.repo.listForUser(userId);
  }

  async update(userId: number, id: number, data: any) {
    const entity = await this.getOne(userId, id);
    Object.assign(entity, data);
    return this.repo.save(entity);
  }

  async remove(userId: number, id: number) {
    const entity = await this.getOne(userId, id);
    await this.repo.remove(entity);
  }
}