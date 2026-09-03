import { SpeciesRepository } from '../repositories/species.repository.js';
import { AppError } from '../errors/AppError.js';

export class SpeciesService {
  private repository = new SpeciesRepository();

  async findAll(page: number = 1, limit: number = 10) {
    return this.repository.findAll(page, limit);
  }

  async findById(id: string) {
    const species = await this.repository.findById(id);
    if (!species) {
      throw new AppError(404, 'Especie no encontrada');
    }
    return species;
  }

  async create(data: any) {
    return this.repository.create(data);
  }

  async update(id: string, data: any) {
    const updated = await this.repository.update(id, data);
    if (!updated) {
      throw new AppError(404, 'Especie no encontrada');
    }
    return updated;
  }

  async delete(id: string) {
    const deleted = await this.repository.delete(id);
    if (!deleted) {
      throw new AppError(404, 'Especie no encontrada');
    }
    return deleted;
  }
}