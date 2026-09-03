import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken } from '../utils/jwt.js';
import { AppError } from '../errors/AppError.js';
import { User } from '../models/user.model.js';

declare global {
  namespace Express {
    interface Request {
      user?: any;
    }
  }
}

export async function authMiddleware(req: Request, res: Response, next: NextFunction) {
  try {
    const token = req.cookies.accessToken;
    if (!token) {
      throw new AppError(401, 'No autorizado. Token no proporcionado.');
    }

    const decoded = verifyAccessToken(token);
    const user = await User.findById(decoded.userId).select('-password -refreshToken');
    if (!user) {
      throw new AppError(401, 'No autorizado. Usuario no encontrado.');
    }

    req.user = user;
    next();
  } catch (error) {
    if (error instanceof Error && error.name === 'TokenExpiredError') {
      next(new AppError(401, 'Token expirado. Usa /refresh para renovarlo.'));
    } else if (error instanceof Error && error.name === 'JsonWebTokenError') {
      next(new AppError(401, 'Token inválido.'));
    } else {
      next(error);
    }
  }
}