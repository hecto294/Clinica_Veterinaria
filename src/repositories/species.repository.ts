import { Species, ISpecies } from '../models/species.model.js';
import { AppError } from '../errors/AppError.js';

export class SpeciesRepository {
  async findAll(page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      Species.find().skip(skip).limit(limit).lean(),
      Species.countDocuments(),
    ]);
    return { data, total, page, limit };
  }

  async findById(id: string): Promise<ISpecies | null> {
    return Species.findById(id).lean();
  }

  async create(data: Partial<ISpecies>): Promise<ISpecies> {
    try {
      return await Species.create(data);
    } catch (error: any) {
      if (error.code === 11000) {
        throw new AppError(409, 'Ya existe una especie con ese nombre');
      }
      throw error;
    }
  }

  async update(id: string, data: Partial<ISpecies>): Promise<ISpecies | null> {
    try {
      return await Species.findByIdAndUpdate(id, data, { new: true, runValidators: true }).lean();
    } catch (error: any) {
      if (error.code === 11000) {
        throw new AppError(409, 'Ya existe una especie con ese nombre');
      }
      throw error;
    }
  }

  async delete(id: string): Promise<boolean> {
    const result = await Species.findByIdAndDelete(id);
    return result !== null;
  }
}