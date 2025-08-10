import { injectable } from 'tsyringe';
export interface EmailPayload { to: string; subject: string; html: string; }
@injectable()
export class EmailService {
  async send({ to, subject, html }: EmailPayload): Promise<void> {
    console.log(`\n[EmailService] Sending email to ${to} -> ${subject}\n${html}\n`);
  }
}