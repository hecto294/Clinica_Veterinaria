import { Request, Response, NextFunction } from 'express';
import { User } from '../models/user.model.js';
import { AppError } from '../errors/AppError.js';

export class UserController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const users = await User.find().select('-password -refreshToken');
      res.status(200).json({ data: users });
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await User.findById(req.params.id).select('-password -refreshToken');
      if (!user) {
        throw new AppError(404, 'Usuario no encontrado');
      }
      res.status(200).json({ data: user });
    } catch (error) {
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await User.findByIdAndDelete(req.params.id);
      if (!user) {
        throw new AppError(404, 'Usuario no encontrado');
      }
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}