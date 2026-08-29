import { z } from 'zod';

// Regex para validar ObjectId de MongoDB (24 caracteres hexadecimales)
const objectIdRegex = /^[0-9a-fA-F]{24}$/;

// Esquema para crear un animal (MongoDB)
export const createAnimalSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido').max(100).trim(),
  speciesId: z.string().regex(objectIdRegex, 'ID de especie inválido'),
  breed: z.string().min(1, 'La raza es requerida').max(50).trim(),
  age: z.number().int().nonnegative('La edad debe ser un número positivo'),
  weight: z.number().positive('El peso debe ser mayor a 0'),
  ownerId: z.number().int().positive('El ID del dueño debe ser un número positivo'),
  active: z.boolean().default(true),
  medicalHistory: z.array(z.string()).default([]),
  lastVisit: z.string().datetime().optional(),
});

// Esquema para actualizar (todos los campos opcionales)
export const updateAnimalSchema = createAnimalSchema.partial();

// Tipos inferidos de Zod
export type CreateAnimalInput = z.infer<typeof createAnimalSchema>;
export type UpdateAnimalInput = z.infer<typeof updateAnimalSchema>;