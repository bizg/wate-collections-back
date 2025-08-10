import { z } from 'zod';

export const registerSchema = z.object(
    {
        fullName: z.string().min(3).max(150),
        email: z.string().email().max(180),
        password: z.string().min(8).max(100)
    }
);

export const loginSchema = z.object(
    {
        email: z.string().email(),
        password: z.string().min(8)
    }
);

export const forgotPasswordSchema = z.object(
    {
        email: z.string().email()
    }
);

export const resetPasswordSchema = z.object(
    {
        token: z.string().min(10),
        newPassword: z.string().min(8).max(100)
    }
);

export type RegisterDTO = z.infer<typeof registerSchema>;

export type LoginDTO = z.infer<typeof loginSchema>;

export type ForgotPasswordDTO = z.infer<typeof forgotPasswordSchema>;

export type ResetPasswordDTO = z.infer<typeof resetPasswordSchema>;