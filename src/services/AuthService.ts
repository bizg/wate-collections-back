import { inject, injectable } from 'tsyringe';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { IUserRepository } from '../repositories/interfaces/IUserRepository';
import { IPasswordResetTokenRepository } from '../repositories/interfaces/IPasswordResetTokenRepository';
import { DI } from '../constants/di';
import { AppError } from '../utils/AppError';
import { TokenService } from './TokenService';
import { EmailService } from './EmailService';
import { env } from '../config/env';
@injectable()
export class AuthService {
  constructor(
    @inject(DI.repositories.User) private userRepo: IUserRepository,
    @inject(DI.repositories.PasswordResetToken) private resetRepo: IPasswordResetTokenRepository,
    @inject(DI.services.Token) private tokenService: TokenService,
    @inject(DI.services.Email) private emailService: EmailService
  ) { }
  async register(fullName: string, email: string, password: string) {
    const existing = await this.userRepo.findByEmail(email.toLowerCase());

    if (existing)
      throw new AppError('Email ya se encuentra registrado', 409);

    const passwordHash = await bcrypt.hash(password, Number(env.bcryptRounds));
    const user = await this.userRepo.create({ fullName, email: email.toLowerCase(), passwordHash });
    const accessToken = this.tokenService.signAccessToken({ id: user.id, email: user.email });

    return { user: this.safeUser(user), accessToken };
  }
  async login(email: string, password: string) {
    const user = await this.userRepo.findByEmail(email.toLowerCase());

    if (!user)
      throw new AppError('Credenciales incorrectas', 401);

    const ok = await bcrypt.compare(password, user.passwordHash);

    if (!ok)
      throw new AppError('Credenciales incorrectas', 401);
    const accessToken = this.tokenService.signAccessToken({ id: user.id, email: user.email });

    return { user: this.safeUser(user), accessToken };
  }
  async requestPasswordReset(email: string) {
    const user = await this.userRepo.findByEmail(email.toLowerCase());

    if (!user) return;

    const rawToken = crypto.randomBytes(32).toString('hex');
    const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
    const expiresAt = new Date(Date.now() + env.reset.ttlMinutes * 60 * 1000);
    await this.resetRepo.createForUser(user, tokenHash, expiresAt);

    const resetUrl = `${env.reset.appBaseUrl}/reset-password?token=${rawToken}`;
    await this.emailService.send({ to: user.email, subject: 'Password reset', html: `<p>Click the link:</p><p><a href="${resetUrl}">${resetUrl}</a></p>` });
  }
  async resetPassword(rawToken: string, newPassword: string) {
    const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
    const record = await this.resetRepo.findValidByHash(tokenHash);

    if (!record)
      throw new AppError('Token inválido', 400);

    record.used = true;
    await this.resetRepo.markUsed(record);

    const user = record.user;
    user.passwordHash = await bcrypt.hash(newPassword, Number(env.bcryptRounds));
    await this.userRepo.save(user);
  }
  private safeUser(user: any) {
    const { passwordHash, resetTokens, ...safe } = user;
    return safe;
  }
}