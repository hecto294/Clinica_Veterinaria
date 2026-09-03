import bcrypt from 'bcrypt';
import { User } from '../models/user.model.js';
import { AppError } from '../errors/AppError.js';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../utils/jwt.js';

export class AuthService {
  async register(data: { email: string; password: string }) {
    try {
      console.log('📝 Service - Datos recibidos:', data);
      const existingUser = await User.findOne({ email: data.email });
      if (existingUser) {
        throw new AppError(409, 'El email ya está registrado');
      }

      console.log('🔐 Hasheando contraseña...');
      const hashedPassword = await bcrypt.hash(data.password, 10);
      console.log('✅ Contraseña hasheada');

      const user = await User.create({
        email: data.email,
        password: hashedPassword,
      });
      console.log('✅ Usuario creado en DB:', user._id);

      const userObj = user.toObject();
      delete userObj.password;
      delete userObj.refreshToken;

      return userObj;
    } catch (error) {
      console.error('❌ Error en register service:', error);
      throw error;
    }
  }

  async login(data: { email: string; password: string }) {
    try {
      const user = await User.findOne({ email: data.email });
      if (!user) {
        throw new AppError(401, 'Credenciales inválidas');
      }

      const isPasswordValid = await bcrypt.compare(data.password, user.password);
      if (!isPasswordValid) {
        throw new AppError(401, 'Credenciales inválidas');
      }

      const accessToken = signAccessToken(user._id.toString());
      const refreshToken = signRefreshToken(user._id.toString());

      const hashedRefreshToken = await bcrypt.hash(refreshToken, 10);
      user.refreshToken = hashedRefreshToken;
      await user.save();

      return { accessToken, refreshToken };
    } catch (error) {
      console.error('❌ Error en login service:', error);
      throw error;
    }
  }

  async refresh(refreshToken: string) {
    try {
      const decoded = verifyRefreshToken(refreshToken);
      const user = await User.findById(decoded.userId);

      if (!user || !user.refreshToken) {
        throw new AppError(401, 'Refresh token inválido');
      }

      const isValid = await bcrypt.compare(refreshToken, user.refreshToken);
      if (!isValid) {
        throw new AppError(401, 'Refresh token inválido');
      }

      const newAccessToken = signAccessToken(user._id.toString());
      const newRefreshToken = signRefreshToken(user._id.toString());

      const hashedNewRefreshToken = await bcrypt.hash(newRefreshToken, 10);
      user.refreshToken = hashedNewRefreshToken;
      await user.save();

      return { accessToken: newAccessToken, refreshToken: newRefreshToken };
    } catch (error) {
      console.error('❌ Error en refresh service:', error);
      throw error;
    }
  }

  async logout(refreshToken: string) {
    try {
      const decoded = verifyRefreshToken(refreshToken);
      const user = await User.findById(decoded.userId);

      if (user) {
        user.refreshToken = undefined;
        await user.save();
      }
    } catch (error) {
      console.error('❌ Error en logout service:', error);
      throw error;
    }
  }
}