import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { Server } from 'http';

describe('AuthController (e2e)', () => {
  let app: INestApplication<Server>;
  const mockAuthService = {
    login: jest.fn().mockResolvedValue({ access_token: 'token' }),
    validateUser: jest.fn().mockResolvedValue({ id: 1, email: 'a@a.com' }),
  };

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [{ provide: AuthService, useValue: mockAuthService }],
    }).compile();
    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('/auth/login (POST) deve retornar access_token', async () => {
    await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'a@a.com', password: '123456' })
      .expect(201)
      .expect({ access_token: 'token' });
  });
});

describe('AuthController', () => {
  let controller: AuthController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: {},
        },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
  });

  it('deve estar definido', () => {
    expect(controller).toBeDefined();
  });
});
