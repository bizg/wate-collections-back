import { container } from 'tsyringe';
import { DI } from '../constants/di';
import { IUserRepository } from '../repositories/interfaces/IUserRepository';
import { UserRepository } from '../repositories/implementations/UserRepository';
import { IWasteRequestRepository } from '../repositories/interfaces/IWasteRequestRepository';
import { WasteRequestRepository } from '../repositories/implementations/WasteRequestRepository';
import { IPasswordResetTokenRepository } from '../repositories/interfaces/IPasswordResetTokenRepository';
import { PasswordResetTokenRepository } from '../repositories/implementations/PasswordResetTokenRepository';
import { AuthService } from '../services/AuthService';
import { TokenService } from '../services/TokenService';
import { EmailService } from '../services/EmailService';
import { WasteRequestService } from '../services/WasteRequestService';

container.register<IUserRepository>(DI.repositories.User, { useClass: UserRepository });
container.register<IPasswordResetTokenRepository>(DI.repositories.PasswordResetToken, { useClass: PasswordResetTokenRepository });
container.register<IWasteRequestRepository>(DI.repositories.WasteRequest, { useClass: WasteRequestRepository });

container.register(DI.services.Auth, { useClass: AuthService });
container.register(DI.services.Token, { useClass: TokenService });
container.register(DI.services.Email, { useClass: EmailService });
container.register(DI.services.WasteRequest, { useClass: WasteRequestService });
