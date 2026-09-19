import { describe, it, expect, jest, beforeEach, afterEach } from '@jest/globals';
import { AnimalService } from '../services/animal.service.js';
import { AnimalRepository } from '../repositories/animal.repository.js';

describe('AnimalService', () => {
  let animalService: AnimalService;

  beforeEach(() => {
    jest.clearAllMocks();
    animalService = new AnimalService();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('findAll', () => {
    it('should return all animals with pagination', async () => {
      const mockData = {
        data: [{ _id: '1', name: 'Max' }],
        total: 1,
        page: 1,
        limit: 10,
      };
      jest.spyOn(AnimalRepository.prototype, 'findAll').mockResolvedValue(mockData as any);

      const result = await animalService.findAll(1, 10);

      expect(result).toEqual(mockData);
    });
  });

  describe('findById', () => {
    it('should return an animal by ID', async () => {
      const mockAnimal = { _id: '1', name: 'Max' };
      jest.spyOn(AnimalRepository.prototype, 'findById').mockResolvedValue(mockAnimal as any);

      const result = await animalService.findById('1');

      expect(result).toEqual(mockAnimal);
    });

    it('should throw AppError 404 if animal not found', async () => {
      jest.spyOn(AnimalRepository.prototype, 'findById').mockResolvedValue(null);

      await expect(animalService.findById('999')).rejects.toMatchObject({
        statusCode: 404,
      });
    });
  });

  describe('create', () => {
    it('should create an animal with valid data', async () => {
      const newAnimal = { name: 'Rex', speciesId: 'sp1', breed: 'Pastor', age: 2, weight: 30, ownerId: 13 };
      const createdAnimal = { _id: 'new-id', ...newAnimal };
      jest.spyOn(AnimalRepository.prototype, 'create').mockResolvedValue(createdAnimal as any);

      const result = await animalService.create(newAnimal as any);

      expect(result).toEqual(createdAnimal);
    });
  });

  describe('update', () => {
    it('should update an animal', async () => {
      const updated = { _id: '1', name: 'Updated' };
      jest.spyOn(AnimalRepository.prototype, 'update').mockResolvedValue(updated as any);

      const result = await animalService.update('1', { name: 'Updated' });

      expect(result).toEqual(updated);
    });

    it('should throw AppError 404 if animal not found', async () => {
      jest.spyOn(AnimalRepository.prototype, 'update').mockResolvedValue(null);

      await expect(animalService.update('999', { name: 'X' })).rejects.toMatchObject({
        statusCode: 404,
      });
    });
  });

  describe('delete', () => {
    it('should delete an animal', async () => {
      jest.spyOn(AnimalRepository.prototype, 'delete').mockResolvedValue(true);

      const result = await animalService.delete('1');

      expect(result).toBe(true);
    });

    it('should throw AppError 404 if animal not found', async () => {
      jest.spyOn(AnimalRepository.prototype, 'delete').mockResolvedValue(false);

      await expect(animalService.delete('999')).rejects.toMatchObject({
        statusCode: 404,
      });
    });
  });
});
