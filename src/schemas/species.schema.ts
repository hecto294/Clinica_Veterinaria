import { z } from 'zod';

export const createSpeciesSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido').max(50).trim(),
  description: z.string().optional(),
});

export const updateSpeciesSchema = createSpeciesSchema.partial();