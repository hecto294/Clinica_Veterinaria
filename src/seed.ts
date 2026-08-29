import mongoose from 'mongoose';
import { Species } from './models/species.model.js';
import { Animal } from './models/animal.model.js';
import logger from './config/logger.js';
import 'dotenv/config';

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI as string);
    logger.info(' Conectado a MongoDB');

    await Animal.deleteMany({});
    await Species.deleteMany({});
    logger.info(' Datos existentes eliminados');

    const species = await Species.insertMany([
      { name: 'perro', description: 'Canino doméstico' },
      { name: 'gato', description: 'Felino doméstico' },
      { name: 'conejo', description: 'Lagomorfo doméstico' },
    ]);
    logger.info(` ${species.length} especies creadas`);

    await Animal.insertMany([
      { name: 'Max', speciesId: species[0]._id, breed: 'Golden Retriever', age: 3, weight: 32.5, ownerId: 1, active: true, medicalHistory: ['Vacunación anual'] },
      { name: 'Luna', speciesId: species[1]._id, breed: 'Siamés', age: 5, weight: 4.2, ownerId: 2, active: true, medicalHistory: ['Esterilización'] },
      { name: 'Rocky', speciesId: species[0]._id, breed: 'Bulldog Francés', age: 2, weight: 12.8, ownerId: 3, active: false, medicalHistory: ['Alergias'] },
      { name: 'Milo', speciesId: species[1]._id, breed: 'Persa', age: 7, weight: 5.1, ownerId: 4, active: true, medicalHistory: ['Enfermedad renal crónica'] },
      { name: 'Nala', speciesId: species[0]._id, breed: 'Labrador', age: 4, weight: 28.0, ownerId: 5, active: true, medicalHistory: ['Displasia de cadera'] },
      { name: 'Simba', speciesId: species[1]._id, breed: 'Maine Coon', age: 3, weight: 7.8, ownerId: 6, active: true, medicalHistory: ['Cardiomiopatía'] },
      { name: 'Bruno', speciesId: species[0]._id, breed: 'Pastor Alemán', age: 6, weight: 38.2, ownerId: 7, active: false, medicalHistory: ['Torsión gástrica'] },
      { name: 'Coco', speciesId: species[2]._id, breed: 'Belier', age: 2, weight: 2.3, ownerId: 8, active: true, medicalHistory: ['Problemas dentales'] },
      { name: 'Toby', speciesId: species[0]._id, breed: 'Yorkshire', age: 1, weight: 2.8, ownerId: 9, active: true, medicalHistory: ['Vacunación inicial'] },
      { name: 'Gizmo', speciesId: species[1]._id, breed: 'Bengala', age: 4, weight: 6.5, ownerId: 10, active: true, medicalHistory: ['Infección urinaria'] },
      { name: 'Lola', speciesId: species[0]._id, breed: 'Poodle', age: 8, weight: 7.5, ownerId: 11, active: true, medicalHistory: ['Artritis'] },
      { name: 'Pelusa', speciesId: species[2]._id, breed: 'Enano', age: 1, weight: 1.5, ownerId: 12, active: true, medicalHistory: ['Revisión inicial'] },
    ]);
    logger.info('Animales creados');
    logger.info('Seed completado exitosamente');
    process.exit(0);
  } catch (error) {
    logger.error(' Error en el seed:', error);
    process.exit(1);
  }
}

seed();