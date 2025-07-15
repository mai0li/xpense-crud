import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExpenseService } from './expense.service';
import { ExpenseController } from './expense.controller';
import { Expense } from '../entities/expense.entity';
import { ExpenseMailService } from './expense-mail.service';
import { UserModule } from '../user/user.module';

@Module({
  imports: [TypeOrmModule.forFeature([Expense]), forwardRef(() => UserModule)],
  providers: [ExpenseService, ExpenseMailService],
  controllers: [ExpenseController],
})
export class ExpenseModule {}
