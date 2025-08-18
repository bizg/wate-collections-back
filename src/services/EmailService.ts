import nodemailer from 'nodemailer';
import { injectable } from 'tsyringe';

export interface EmailPayload { to: string; subject: string; html: string; }

@injectable()
export class EmailService {
  private transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
      tls: {
    rejectUnauthorized: false, // ⚠️ Ignora certificados no confiables
  },
    });
  }

  async send({ to, subject, html }: EmailPayload): Promise<void> {
    await this.transporter.sendMail({
      from: `"EcoCollect" <${process.env.SMTP_USER}>`,
      to,
      subject,
      html,
    });
  }
}