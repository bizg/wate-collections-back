import { inject, injectable } from 'tsyringe';
import { Request, Response } from 'express';
import { AuthService } from '../services/AuthService';
import { DI } from '../constants/di';
@injectable()
export class AuthController {

  constructor(@inject(DI.services.Auth) private auth: AuthService) { }

  register = async (req: Request, res: Response) => {
    try {
      const { fullName, email, password } = req.body as { fullName: string; email: string; password: string };
      const result = await this.auth.register(fullName, email, password);
      res.status(201).json(result);
    } catch (error) {
      res.status(400).json({ message: (error as Error).message });
    }
  };

  login = async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body as { email: string; password: string };
      const result = await this.auth.login(email, password);
      res.json(result);
    } catch (error) {
      res.status(400).json({ message: (error as Error).message });
    }
  };

  forgotPassword = async (req: Request, res: Response) => {
    try {
      const { email } = req.body as { email: string };
      await this.auth.requestPasswordReset(email);
      res.json({ message: 'Si el correo existe, llegara un email con la recuperacion de contraseña' });
    } catch (error) {
      res.status(400).json({ message: (error as Error).message });
    }
  };
  
  resetPassword = async (req: Request, res: Response) => {
    try {
      const { token, newPassword } = req.body as { token: string; newPassword: string };
      await this.auth.resetPassword(token, newPassword);
      res.json({ message: 'Password updated successfully' });
    } catch (error) {
      res.status(400).json({ message: (error as Error).message });
    }
  };
}