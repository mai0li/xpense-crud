import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { UserService } from '../user/user.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

// Mock bcrypt at the module level
jest.mock('bcrypt');
const mockedBcrypt = bcrypt as jest.Mocked<typeof bcrypt>;

describe('AuthService', () => {
  let service: AuthService;
  let userService: UserService;
  let jwtService: JwtService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: UserService,
          useValue: {
            findByEmail: jest.fn(),
          },
        },
        {
          provide: JwtService,
          useValue: {
            sign: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    userService = module.get<UserService>(UserService);
    jwtService = module.get<JwtService>(JwtService);

    // Clear all mocks before each test
    jest.clearAllMocks();
  });

  it('deve estar definido', () => {
    expect(service).toBeDefined();
  });

  describe('validateUser', () => {
    it('deve retornar dados do usuário se as credenciais forem válidas', async () => {
      jest.spyOn(userService, 'findByEmail').mockResolvedValue({
        id: 1,
        email: 'a@a.com',
        password: 'hashedPassword',
        expenses: [],
      } as unknown as import('../entities/user.entity').User);
      mockedBcrypt.compare.mockResolvedValue(true as never);
      const result = await service.validateUser('a@a.com', '123');
      expect(result).toEqual({ id: 1, email: 'a@a.com', expenses: [] });
    });
    it('deve retornar null se as credenciais forem inválidas', async () => {
      jest.spyOn(userService, 'findByEmail').mockResolvedValue(undefined);
      const result = await service.validateUser('a@a.com', '123');
      expect(result).toBeNull();
    });
  });

  describe('login', () => {
    it('deve retornar um access_token', () => {
      jest.spyOn(jwtService, 'sign').mockReturnValue('token');
      const result = service.login({ id: 1, email: 'a@a.com' });
      expect(result).toEqual({ access_token: 'token' });
    });
  });
});
