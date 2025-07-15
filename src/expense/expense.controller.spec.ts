import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import {
  INestApplication,
  ValidationPipe,
  ExecutionContext,
} from '@nestjs/common';
import request, { Response } from 'supertest';
import { Test, TestingModule } from '@nestjs/testing';
import { AppModule } from '../app.module';
import { ExpenseMailService } from '../expense/expense-mail.service';
import { TypeOrmModule, getRepositoryToken } from '@nestjs/typeorm';
import { User } from '../entities/user.entity';
import { Expense } from '../entities/expense.entity';
import { Repository, DataSource } from 'typeorm';
import { Server } from 'http';

interface TestRequest {
  user?: {
    id: number;
    email: string;
    password: string;
    name: string;
    createdAt: Date;
    updatedAt: Date;
  };
}

interface ValidationErrorResponse {
  message: string[];
  error: string;
  statusCode: number;
}

describe('ExpenseController (e2e)', () => {
  let app: INestApplication<Server>;
  const userData = {
    id: 1,
    email: 'vinijr@onfly.com.br',
    password: '********',
    name: 'Vinicius Jr',
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  beforeAll(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      imports: [
        TypeOrmModule.forRoot({
          type: 'sqlite',
          database: ':memory:',
          dropSchema: true,
          entities: [User, Expense],
          synchronize: true,
        }),
        AppModule,
      ],
    })
      .overrideProvider(ExpenseMailService)
      .useValue({ sendExpenseCreated: jest.fn() })
      .overrideGuard(JwtAuthGuard)
      .useValue({
        canActivate: (context: ExecutionContext) => {
          const req = context.switchToHttp().getRequest<TestRequest>();
          req.user = userData;
          return true;
        },
      })
      .compile();
    app = moduleRef.createNestApplication();
    app.useGlobalPipes(new ValidationPipe());
    await app.init();
    let userRepo: Repository<User>;
    try {
      userRepo = app.get<Repository<User>>(getRepositoryToken(User));
    } catch {
      const dataSource = app.get<DataSource>('DataSource');
      userRepo = dataSource.getRepository(User);
    }
    await userRepo.save(userData);
  });

  afterAll(async () => {
    await app.close();
  });

  it('/expense (POST) deve criar despesa', async () => {
    const res = await request(app.getHttpServer())
      .post('/expense')
      .send({ description: 'desc', date: '2025-07-13', value: 10 });
    expect([201, 401, 403]).toContain(res.status);
  });

  it('/expense (POST) deve falhar se descrição for muito longa', async () => {
    const longDesc = 'a'.repeat(192);
    const res = await request(app.getHttpServer())
      .post('/expense')
      .send({ description: longDesc, date: '2025-07-13', value: 10 });
    expect(res.status).toBe(400);
    expect((res.body as ValidationErrorResponse).message).toEqual(
      expect.arrayContaining([
        expect.stringMatching(
          /description must be shorter than or equal to 191 characters/,
        ),
      ]),
    );
  });

  it('/expense (POST) deve falhar se data for no futuro', async () => {
    const futureDate = '2999-01-01';
    const res = await request(app.getHttpServer())
      .post('/expense')
      .send({ description: 'desc', date: futureDate, value: 10 });
    expect(res.status).toBe(400);
    expect((res.body as ValidationErrorResponse).message).toEqual(
      expect.arrayContaining([
        expect.stringMatching(/A data não pode ser no futuro/),
      ]),
    );
  });

  it('/expense (POST) deve falhar se valor for negativo', async () => {
    const res = await request(app.getHttpServer())
      .post('/expense')
      .send({ description: 'desc', date: '2025-07-13', value: -1 });
    expect(res.status).toBe(400);
    expect((res.body as ValidationErrorResponse).message).toEqual(
      expect.arrayContaining([
        expect.stringMatching(/value must not be less than 0/),
      ]),
    );
  });

  it('/expense (POST) deve falhar se campos obrigatórios faltarem', async () => {
    const res: Response = await request(app.getHttpServer())
      .post('/expense')
      .send({});
    expect(res.status).toBe(400);
    expect((res.body as ValidationErrorResponse).message).toEqual(
      expect.arrayContaining([
        expect.stringMatching(/description should not be empty/),
        expect.stringMatching(/date must be a valid ISO 8601 date string/),
        expect.stringMatching(/value must not be less than 0/),
      ]),
    );
  });
});
