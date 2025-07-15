import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { UserService } from './user.service';
import { User } from '../entities/user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

// Mock bcrypt at the module level
jest.mock('bcrypt');
const mockedBcrypt = bcrypt as jest.Mocked<typeof bcrypt>;

describe('UserService', () => {
  let service: UserService;
  let repo: Repository<User>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UserService,
        {
          provide: getRepositoryToken(User),
          useValue: {
            findOne: jest.fn(),
            create: jest.fn(),
            save: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<UserService>(UserService);
    repo = module.get<Repository<User>>(getRepositoryToken(User));

    // Clear all mocks before each test
    jest.clearAllMocks();
  });

  it('deve estar definido', () => {
    expect(service).toBeDefined();
  });

  describe('findByEmail', () => {
    it('deve retornar um usuário se encontrado', async () => {
      const user: User = {
        id: 1,
        email: 'test@test.com',
        password: 'hash',
        expenses: [],
      };
      jest.spyOn(repo, 'findOne').mockResolvedValue(user);
      expect(await service.findByEmail('test@test.com')).toEqual(user);
    });
    it('deve retornar undefined se não encontrado', async () => {
      jest.spyOn(repo, 'findOne').mockResolvedValue(null);
      expect(await service.findByEmail('notfound@test.com')).toBeUndefined();
    });
  });

  describe('create', () => {
    it('deve fazer hash da senha e salvar usuário', async () => {
      const dto = { email: 'new@test.com', password: '123456' };
      const hash = 'hashed';
      mockedBcrypt.hash.mockResolvedValue(hash as never);
      jest
        .spyOn(repo, 'create')
        .mockReturnValue({ email: dto.email, password: hash } as User);
      jest.spyOn(repo, 'save').mockResolvedValue({
        id: 1,
        email: dto.email,
        password: hash,
        expenses: [],
      } as User);
      const result = await service.create(dto);
      expect(result).toEqual({
        id: 1,
        email: dto.email,
        password: hash,
        expenses: [],
      });
      expect(bcrypt.hash).toHaveBeenCalledWith(dto.password, 10);
    });
  });
});
