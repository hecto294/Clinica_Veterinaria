
import { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors/AppError.js';

export function requireRole(...allowedRoles: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.user) {
        throw new AppError(401, 'No autorizado. Usuario no autenticado.');
      }

      const userRole = req.user.role;

      if (!allowedRoles.includes(userRole)) {
        throw new AppError(
          403,
          `Acceso denegado. Se requiere rol: ${allowedRoles.join(' o ')}`
        );
      }

      next();
    } catch (error) {
      next(error);
    }
  };
}