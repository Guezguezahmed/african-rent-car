import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import {
  BadRequestException,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { AuthService } from './auth.service';
import { User, UserRole } from '../users/schemas/user.schema';
import { MailService } from '../mail/mail.service';

describe('AuthService', () => {
  let service: AuthService;

  const mockUserModel = {
    findOne: jest.fn(),
    create: jest.fn(),
    findById: jest.fn(),
  };

  const mockJwtService = {
    sign: jest.fn().mockReturnValue('signed-jwt-token'),
  };

  const mockConfigService = {
    get: jest.fn(),
  };

  const mockMailService = {
    sendVerificationEmail: jest
      .fn()
      .mockResolvedValue({ previewUrl: 'http://preview', verifyLink: 'http://verify' }),
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: getModelToken(User.name), useValue: mockUserModel },
        { provide: JwtService, useValue: mockJwtService },
        { provide: ConfigService, useValue: mockConfigService },
        { provide: MailService, useValue: mockMailService },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('rejects registration when email is already verified', async () => {
    mockUserModel.findOne.mockResolvedValue({
      email: 'ahmed@example.com',
      isEmailVerified: true,
    });

    await expect(
      service.register({
        email: 'Ahmed@example.com',
        password: 'Password123!',
        firstName: 'Ahmed',
        lastName: 'Guezguez',
      } as any),
    ).rejects.toThrow(ConflictException);
  });

  it('rejects login for unverified user accounts', async () => {
    const passwordHash = await bcrypt.hash('Password123!', 4);
    mockUserModel.findOne.mockReturnValue({
      select: jest.fn().mockResolvedValue({
        _id: 'u1',
        email: 'ahmed@example.com',
        password: passwordHash,
        isEmailVerified: false,
      }),
    });

    await expect(
      service.login({ email: 'ahmed@example.com', password: 'Password123!' }),
    ).rejects.toThrow(UnauthorizedException);
  });

  it('logs in verified user and strips password from response', async () => {
    const passwordHash = await bcrypt.hash('Password123!', 4);
    mockUserModel.findOne.mockReturnValue({
      select: jest.fn().mockResolvedValue({
        _id: { toString: () => 'u1' },
        email: 'ahmed@example.com',
        password: passwordHash,
        role: UserRole.CUSTOMER,
        isEmailVerified: true,
        toObject: () => ({
          _id: 'u1',
          email: 'ahmed@example.com',
          password: passwordHash,
          role: UserRole.CUSTOMER,
        }),
      }),
    });

    const res = await service.login({
      email: 'ahmed@example.com',
      password: 'Password123!',
    });

    expect(res.token).toBe('signed-jwt-token');
    expect(res.user).not.toHaveProperty('password');
    expect(res.user.email).toBe('ahmed@example.com');
  });

  it('rejects verifyEmail when token is empty or invalid', async () => {
    await expect(service.verifyEmail('')).rejects.toThrow(BadRequestException);

    mockUserModel.findOne.mockResolvedValue(null);
    await expect(service.verifyEmail('invalid-token')).rejects.toThrow(
      BadRequestException,
    );
  });
});
