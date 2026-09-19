import { describe, it, expect, jest, beforeEach } from '@jest/globals';

// Mock de JWT
jest.mock('../utils/jwt.js', () => ({
  signAccessToken: jest.fn(() => 'access-token'),
  signRefreshToken: jest.fn(() => 'refresh-token'),
  verifyAccessToken: jest.fn(),
  verifyRefreshToken: jest.fn(),
}));

import bcrypt from 'bcrypt';
import { AuthService } from '../services/auth.service.js';
import { User } from '../models/user.model.js';

describe('AuthService', () => {
  let authService: AuthService;

  beforeEach(() => {
    jest.clearAllMocks();
    jest.restoreAllMocks();
    authService = new AuthService();
  });

  describe('register', () => {
    it('should register a new user successfully', async () => {
      const mockUser = {
        _id: 'u1',
        email: 'test@test.com',
        password: 'hashed',
        role: 'user',
        toObject: () => ({ _id: 'u1', email: 'test@test.com', role: 'user' }),
      };

      jest.spyOn(User, 'findOne').mockResolvedValue(null);
      jest.spyOn(bcrypt, 'hash').mockImplementation(() => Promise.resolve('hashed') as never);
      jest.spyOn(User, 'create').mockResolvedValue(mockUser as any);

      const result = await authService.register({ email: 'test@test.com', password: '12345678' });

      expect(result).toBeDefined();
    });

    it('should throw AppError 409 if email already exists', async () => {
      jest.spyOn(User, 'findOne').mockResolvedValue({ email: 'test@test.com' } as any);

      await expect(
        authService.register({ email: 'test@test.com', password: '12345678' })
      ).rejects.toMatchObject({ statusCode: 409 });
    });
  });

  describe('login', () => {
    it('should login successfully', async () => {
      const mockUser = {
        _id: 'u1',
        email: 'test@test.com',
        password: 'hashed',
        role: 'user',
        save: jest.fn(() => Promise.resolve(true)),
      };

      jest.spyOn(User, 'findOne').mockResolvedValue(mockUser as any);
      jest.spyOn(bcrypt, 'compare').mockImplementation(() => Promise.resolve(true) as never);
      jest.spyOn(bcrypt, 'hash').mockImplementation(() => Promise.resolve('hashedRefresh') as never);

      const result = await authService.login({ email: 'test@test.com', password: '12345678' });

      expect(result).toHaveProperty('accessToken');
      expect(result).toHaveProperty('refreshToken');
    });

    it('should throw AppError 401 if credentials invalid', async () => {
      jest.spyOn(User, 'findOne').mockResolvedValue(null);

      await expect(
        authService.login({ email: 'test@test.com', password: 'wrong' })
      ).rejects.toMatchObject({ statusCode: 401 });
    });
  });
});
