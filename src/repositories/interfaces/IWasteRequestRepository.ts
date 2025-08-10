import { WasteRequest } from '../../entities/WasteRequest'; 
export interface IWasteRequestRepository { create(data: Partial<WasteRequest>): Promise<WasteRequest>; 
    findByIdForUser(id: number, userId: number): Promise<WasteRequest | null>; 
    listForUser(userId: number): Promise<WasteRequest[]>; 
    save(entity: WasteRequest): Promise<WasteRequest>; 
    remove(entity: WasteRequest): Promise<void>; 
}