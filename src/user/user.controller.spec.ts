import { INestApplication } from '@nestjs/common';
import request, { Response } from 'supertest';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { Test, TestingModule } from '@nestjs/testing';
import { Server } from 'http';

interface PurgeResponse {
  message: string;
}

interface UserResponse {
  id: number;
  email: string;
}

describe('UserController (e2e)', () => {
  let app: INestApplication<Server>;
  const mockUserService = {
    register: jest.fn().mockResolvedValue({ id: 1, email: 'a@a.com' }),
    findByEmail: jest.fn().mockResolvedValue(undefined),
    create: jest.fn().mockResolvedValue({ id: 1, email: 'a@a.com' }),
    purge: jest.fn().mockResolvedValue(undefined),
  };

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [UserController],
      providers: [{ provide: UserService, useValue: mockUserService }],
    }).compile();
    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('/user/register (POST) deve registrar usuário', async () => {
    await request(app.getHttpServer())
      .post('/user/register')
      .send({ email: 'a@a.com', password: '123456' })
      .expect(201)
      .expect({ id: 1, email: 'a@a.com' } as UserResponse);
  });

  it('/user/purge (POST) deve remover todos os usuários', async () => {
    const res: Response = await request(app.getHttpServer())
      .post('/user/purge')
      .send();
    expect(res.status).toBe(201);
    expect(res.body as PurgeResponse).toEqual({
      message: 'Todos os usuários foram removidos.',
    });
  });
});

describe('UserController', () => {
  let controller: UserController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserController],
      providers: [
        {
          provide: UserService,
          useValue: {},
        },
      ],
    }).compile();

    controller = module.get<UserController>(UserController);
  });

  it('deve estar definido', () => {
    expect(controller).toBeDefined();
  });
});
