import { PasswordResetToken } from '../../entities/PasswordResetToken'
import { User } from '../../entities/User'
export interface IPasswordResetTokenRepository { createForUser(user: User, tokenHash: string, expiresAt: Date): Promise<PasswordResetToken>
    findValidByHash(tokenHash: string): Promise<PasswordResetToken | null>
    markUsed(token: PasswordResetToken): Promise<void>
}