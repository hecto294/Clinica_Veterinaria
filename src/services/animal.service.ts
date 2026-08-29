import { AnimalRepository } from '../repositories/animal.repository.js';
import { AppError } from '../errors/AppError.js';

export class AnimalService {
  private repository = new AnimalRepository();

  async findAll(page: number = 1, limit: number = 10) {
    return this.repository.findAll(page, limit);
  }

  async findById(id: string) {
    const animal = await this.repository.findById(id);
    if (!animal) {
      throw new AppError(404, 'Animal no encontrado');
    }
    return animal;
  }

  async create(data: any) {
    return this.repository.create(data);
  }

  async update(id: string, data: any) {
    const updated = await this.repository.update(id, data);
    if (!updated) {
      throw new AppError(404, 'Animal no encontrado');
    }
    return updated;
  }

  async delete(id: string) {
    const deleted = await this.repository.delete(id);
    if (!deleted) {
      throw new AppError(404, 'Animal no encontrado');
    }
    return deleted;
  }
}