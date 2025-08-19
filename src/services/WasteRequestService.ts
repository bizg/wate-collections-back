import { inject, injectable } from 'tsyringe';
import { IWasteRequestRepository } from '../repositories/interfaces/IWasteRequestRepository';
import { DI } from '../constants/di';
import { AppError } from '../utils/AppError';
@injectable() 
export class WasteRequestService {

  constructor(@inject(DI.repositories.WasteRequest) private repo: IWasteRequestRepository) { }

  createForUser(userId: number, data: any) {
    // Obtener la fecha seleccionada
    const preferredDate = new Date(data.preferredPickupDate);
    
    // Calcular la próxima fecha
    let nextPickupDate = null;
    
    switch (data.frequency) {
      case 'daily':
        nextPickupDate = new Date(preferredDate);
        nextPickupDate.setDate(preferredDate.getDate() + 1);
        break;
      case 'weekly':
        nextPickupDate = new Date(preferredDate);
        nextPickupDate.setDate(preferredDate.getDate() + 7);
        break;
      case 'biweekly':
        nextPickupDate = new Date(preferredDate);
        nextPickupDate.setDate(preferredDate.getDate() + 14);
        break;
      case 'monthly':
        nextPickupDate = new Date(preferredDate);
        nextPickupDate.setMonth(preferredDate.getMonth() + 1);
        break;
      case 'unique':
        // Para recolecciones únicas, usamos la misma fecha preferida
        nextPickupDate = new Date(preferredDate);
        break;
      default:
        throw new AppError('frecuencia no válida', 400);
    }
    
    // Añadir la próxima fecha de recogida
    return this.repo.create({ ...data, nextPickupDate, user: { id: userId } as any });
  }

  async getOne(userId: number, id: number) {
    const entity = await this.repo.findByIdForUser(id, userId);
    if (!entity)
      throw new AppError('recurso no encontrado', 404); 
    return entity;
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