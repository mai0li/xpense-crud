import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { ExpenseService } from './expense.service';
import { Expense } from '../entities/expense.entity';
import { User } from '../entities/user.entity';
import { Repository } from 'typeorm';
import { ExpenseMailService } from './expense-mail.service';
import { UserService } from '../user/user.service';

describe('ExpenseService', () => {
  let service: ExpenseService;
  let repo: Repository<Expense>;
  let mailService: ExpenseMailService;
  let userService: UserService;
  const user = { id: 1, email: 'a@a.com' } as User;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ExpenseService,
        {
          provide: getRepositoryToken(Expense),
          useValue: {
            create: jest.fn(),
            save: jest.fn(),
            find: jest.fn(),
            findOne: jest.fn(),
            remove: jest.fn(),
          },
        },
        {
          provide: ExpenseMailService,
          useValue: {
            sendExpenseCreated: jest.fn(),
          },
        },
        {
          provide: UserService,
          useValue: {
            findByEmail: jest.fn(),
            findOne: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<ExpenseService>(ExpenseService);
    repo = module.get<Repository<Expense>>(getRepositoryToken(Expense));
    mailService = module.get<ExpenseMailService>(ExpenseMailService);
    userService = module.get<UserService>(UserService);
  });

  it('deve estar definido', () => {
    expect(service).toBeDefined();
  });

  it('deve criar uma despesa e enviar email', async () => {
    const dto = { description: 'desc', date: '2024-01-01', value: 10 };
    const expense = { ...dto, user } as Expense;
    jest.spyOn(userService, 'findByEmail').mockResolvedValue(user);
    jest.spyOn(repo, 'create').mockReturnValue(expense);
    jest.spyOn(repo, 'save').mockResolvedValue(expense);
    jest.spyOn(mailService, 'sendExpenseCreated').mockResolvedValue(undefined);
    const result = await service.create(dto, user);
    expect(result).toEqual(expense);
    // eslint-disable-next-line @typescript-eslint/unbound-method
    expect(mailService.sendExpenseCreated).toHaveBeenCalledWith(user, expense);
  });

  it('deve criar uma despesa com userEmail e enviar email', async () => {
    const dto = {
      description: 'desc',
      date: '2024-01-01',
      value: 10,
      userEmail: 'b@b.com',
    };
    const targetUser = { id: 2, email: 'b@b.com' } as User;
    const expense = {
      id: 1,
      description: dto.description,
      date: dto.date,
      value: dto.value,
      user: targetUser,
      userId: targetUser.id,
    } as unknown as Expense;
    jest.spyOn(userService, 'findByEmail').mockResolvedValue(targetUser);
    jest.spyOn(repo, 'create').mockReturnValue(expense);
    jest.spyOn(repo, 'save').mockResolvedValue(expense);
    jest.spyOn(mailService, 'sendExpenseCreated').mockResolvedValue(undefined);
    const result = await service.create(dto, user);
    expect(result).toEqual(expense);
    // eslint-disable-next-line @typescript-eslint/unbound-method
    expect(mailService.sendExpenseCreated).toHaveBeenCalledWith(
      targetUser,
      expense,
    );
  });

  it('deve encontrar todas as despesas do usuário', async () => {
    const expenses = [{ id: 1, user }] as Expense[];
    jest.spyOn(repo, 'find').mockResolvedValue(expenses);
    expect(await service.findAll(user)).toEqual(expenses);
  });

  it('deve encontrar uma despesa do usuário', async () => {
    const expense = { id: 1, user, userId: user.id } as Expense;
    jest.spyOn(repo, 'findOne').mockResolvedValue(expense);
    expect(await service.findOne(1, user)).toEqual(expense);
  });

  it('deve lançar erro se a despesa não for encontrada', async () => {
    jest.spyOn(repo, 'findOne').mockResolvedValue(null);
    await expect(service.findOne(1, user)).rejects.toThrow();
  });

  it('deve lançar erro se o usuário não for o proprietário', async () => {
    const otherUser = { id: 2, email: 'other@test.com' } as User;
    const expense = { id: 1, user: otherUser, userId: otherUser.id } as Expense;
    jest.spyOn(repo, 'findOne').mockResolvedValue(expense);
    await expect(service.findOne(1, user)).rejects.toThrow();
  });

  it('deve atualizar uma despesa', async () => {
    const expense = { id: 1, user } as Expense;
    jest.spyOn(service, 'findOne').mockResolvedValue(expense);
    jest
      .spyOn(repo, 'save')
      .mockResolvedValue({ ...expense, description: 'new' });
    const result = await service.update(1, { description: 'new' }, user);
    expect(result).toEqual({ ...expense, description: 'new' });
  });

  it('deve remover uma despesa', async () => {
    const expense = { id: 1, user } as Expense;
    jest.spyOn(service, 'findOne').mockResolvedValue(expense);
    jest.spyOn(repo, 'remove').mockResolvedValue(expense);
    await expect(service.remove(1, user)).resolves.toBeUndefined();
  });
});
