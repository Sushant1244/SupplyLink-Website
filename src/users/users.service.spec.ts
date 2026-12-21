import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { UsersService } from './users.service.js';
import { User } from './schemas/user.schema.js';

describe('UsersService', () => {
  let service: UsersService;
  let userModel: {
    findOne: ReturnType<typeof vi.fn>;
    create: ReturnType<typeof vi.fn>;
  };

  beforeEach(async () => {
    userModel = {
      findOne: vi.fn().mockResolvedValue(null),
      create: vi.fn().mockImplementation(async (fields) => ({
        toObject: () => ({ _id: 'user-id', ...fields, __v: 0 }),
      })),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getModelToken(User.name),
          useValue: userModel,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('creates a SupplyLink marketplace profile and omits the password from the response', async () => {
    const response = await service.register({
      name: 'Jordan Lee',
      email: 'jordan@example.com',
      password: 'secure-password',
      phoneNumber: '5551234567',
      companyName: 'Northstar Produce',
      location: 'Portland',
      accountType: 'supplier',
    });

    const savedUser = userModel.create.mock.calls[0][0];
    expect(savedUser).toMatchObject({
      name: 'Jordan Lee',
      email: 'jordan@example.com',
      phoneNumber: '5551234567',
      companyName: 'Northstar Produce',
      location: 'Portland',
      accountType: 'supplier',
      profileImage: 'default-profile.png',
      role: 'user',
      isVerified: false,
    });
    expect(savedUser.password).not.toBe('secure-password');
    expect(response.user).not.toHaveProperty('password');
  });
});
