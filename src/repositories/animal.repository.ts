import { Animal, IAnimal } from '../models/animal.model.js';
import { AppError } from '../errors/AppError.js';
import mongoose from 'mongoose';

export class AnimalRepository {
  async findAll(page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      Animal.find()
        .skip(skip)
        .limit(limit)
        .populate('speciesId', 'name description')
        .lean(),
      Animal.countDocuments(),
    ]);
    return { data, total, page, limit };
  }

  async findById(id: string): Promise<IAnimal | null> {
    return Animal.findById(id).populate('speciesId', 'name description').lean();
  }

  async create(data: Partial<IAnimal>): Promise<IAnimal> {
    try {
      return await Animal.create(data);
    } catch (error: any) {
      if (error instanceof mongoose.Error.CastError) {
        throw new AppError(400, 'ID de especie inválido');
      }
      if (error.code === 11000) {
        throw new AppError(409, 'Ya existe un animal con ese nombre');
      }
      throw error;
    }
  }

  async update(id: string, data: Partial<IAnimal>): Promise<IAnimal | null> {
    try {
      return await Animal.findByIdAndUpdate(id, data, { new: true, runValidators: true })
        .populate('speciesId', 'name description')
        .lean();
    } catch (error: any) {
      if (error instanceof mongoose.Error.CastError) {
        throw new AppError(400, 'ID inválido');
      }
      if (error.code === 11000) {
        throw new AppError(409, 'Ya existe un animal con ese nombre');
      }
      throw error;
    }
  }

  async delete(id: string): Promise<boolean> {
    try {
      const result = await Animal.findByIdAndDelete(id);
      return result !== null;
    } catch (error: any) {
      if (error instanceof mongoose.Error.CastError) {
        throw new AppError(400, 'ID inválido');
      }
      throw error;
    }
  }
}