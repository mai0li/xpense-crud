import { Injectable } from '@nestjs/common';
import nodemailer from 'nodemailer';
import { User } from '../entities/user.entity';
import { Expense } from '../entities/expense.entity';

@Injectable()
export class ExpenseMailService {
  private transporter: import('nodemailer').Transporter =
    nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

  async sendExpenseCreated(user: User, expense: Expense): Promise<void> {
    try {
      await this.transporter.sendMail({
        from: 'xpense_crud@onfly.com.br',
        to: user.email,
        subject: 'despesa cadastrada',
        text: `Olá, sua despesa: "${expense.description}" foi cadastrada com sucesso!`,
      });
    } catch (err: unknown) {
      // Vai sempre cair aqui, a menos que um servidor SMTP válido seja configurado no .env
      if (err instanceof Error) {
        console.warn('Falha ao enviar e-mail:', err.message);
      } else {
        console.warn('Falha ao enviar e-mail:', err);
      }
    }
  }
}
