export const DI = {
    repositories: {
        User: 'UserRepository',
        WasteRequest: 'WasteRequestRepository',
        PasswordResetToken: 'PasswordResetTokenRepository'
    },
    services: {
        Auth: 'AuthService',
        Token: 'TokenService',
        Email: 'EmailService',
        WasteRequest: 'WasteRequestService'
    }
} as const;