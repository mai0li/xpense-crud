import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
  Inject,
  forwardRef,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Expense } from '../entities/expense.entity';
import { User } from '../entities/user.entity';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { ExpenseMailService } from './expense-mail.service';
import { UserService } from '../user/user.service';

@Injectable()
export class ExpenseService {
  async purgeAll(): Promise<{ deleted: number }> {
    const result = await this.expenseRepository.delete({});
    const queryRunner =
      this.expenseRepository.manager.connection.createQueryRunner();
    try {
      await queryRunner.connect();
      const dbType = this.expenseRepository.manager.connection.options.type;
      if (dbType === 'sqlite') {
        await queryRunner.query(
          'DELETE FROM sqlite_sequence WHERE name = "expense";',
        );
      } else if (dbType === 'postgres') {
        await queryRunner.query(
          'ALTER SEQUENCE expense_id_seq RESTART WITH 1;',
        );
      }
    } finally {
      await queryRunner.release();
    }
    return { deleted: result.affected || 0 };
  }

  constructor(
    @InjectRepository(Expense)
    private expenseRepository: Repository<Expense>,
    private readonly mailService: ExpenseMailService,
    @Inject(forwardRef(() => UserService))
    private readonly userService: UserService,
  ) {}

  async create(
    createExpenseDto: CreateExpenseDto,
    user: User,
  ): Promise<Expense> {
    const userEntity = await this.userService.findByEmail(user.email);
    if (!userEntity) {
      throw new BadRequestException('Usuário não encontrado.');
    }
    const expense = this.expenseRepository.create({
      description: createExpenseDto.description,
      date: createExpenseDto.date,
      value: createExpenseDto.value,
      user: userEntity,
    });
    const saved = await this.expenseRepository.save(expense);
    await this.mailService.sendExpenseCreated(userEntity, saved);
    if (
      saved.user &&
      typeof saved.user === 'object' &&
      'password' in saved.user
    ) {
      delete (saved.user as { password?: string }).password;
    }
    return saved;
  }

  async findAll(user: User): Promise<Expense[]> {
    const expenses = await this.expenseRepository.find({
      where: { userId: user.id },
      relations: ['user'],
    });
    for (const exp of expenses) {
      if (exp.user && typeof exp.user === 'object' && 'password' in exp.user) {
        delete (exp.user as { password?: string }).password;
      }
    }
    return expenses;
  }

  async findOne(id: number, user: User): Promise<Expense> {
    const expense = await this.expenseRepository.findOne({
      where: { id },
      relations: ['user'],
    });
    if (!expense) throw new NotFoundException('Despesa não encontrada');
    if (expense.userId !== user.id) {
      throw new ForbiddenException(
        'Acesso negado. O usuário não tem permissão para acessar esta despesa.',
      );
    }
    if (
      expense.user &&
      typeof expense.user === 'object' &&
      'password' in expense.user
    ) {
      delete (expense.user as { password?: string }).password;
    }
    return expense;
  }

  async update(
    id: number,
    dto: Partial<CreateExpenseDto>,
    user: User,
  ): Promise<Expense> {
    const expense = await this.findOne(id, user);
    Object.assign(expense, dto);
    const updated = await this.expenseRepository.save(expense);
    if (
      updated.user &&
      typeof updated.user === 'object' &&
      'password' in updated.user
    ) {
      delete (updated.user as { password?: string }).password;
    }
    return updated;
  }

  async remove(id: number, user: User): Promise<void> {
    const expense = await this.findOne(id, user);
    await this.expenseRepository.remove(expense);
  }
}
