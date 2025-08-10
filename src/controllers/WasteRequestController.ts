import { inject, injectable } from 'tsyringe';
import { Request, Response } from 'express';
import { WasteRequestService } from '../services/WasteRequestService';
import { DI } from '../constants/di';
@injectable()
export class WasteRequestController {

  constructor(@inject(DI.services.WasteRequest) private service: WasteRequestService) { }

  create = async (req: Request, res: Response) => {
    try {
      const userId = req.user!.id;
      const created = await this.service.createForUser(userId, req.body);
      res.status(201).json(created);
    } catch (error) {
      res.status(400).json({ message: (error as Error).message });
    }
  };

  list = async (req: Request, res: Response) => {
    try {
      const userId = req.user!.id;
      const items = await this.service.list(userId);
      res.json(items);
    } catch (error) {
      res.status(400).json({ message: (error as Error).message });
    }
  };

  getOne = async (req: Request, res: Response) => {
    try {
      const userId = req.user!.id;
      const id = Number(req.params.id);
      const item = await this.service.getOne(userId, id);
      res.json(item);
    } catch (error) {
      res.status(400).json({ message: (error as Error).message });
    }
  };

  update = async (req: Request, res: Response) => {
    try {
      const userId = req.user!.id;
      const id = Number(req.params.id);
      const updated = await this.service.update(userId, id, req.body);
      res.json(updated);
    } catch (error) {
      res.status(400).json({ message: (error as Error).message });
    }
  };

  remove = async (req: Request, res: Response) => {
    try {
      const userId = req.user!.id;
      const id = Number(req.params.id);
      await this.service.remove(userId, id);
      res.status(204).send();
    } catch (error) {
      res.status(400).json({ message: (error as Error).message });
    }
  };
}