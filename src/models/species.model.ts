import { Schema, model, Document } from 'mongoose';

export interface ISpecies extends Document {
  name: string;
  description?: string;
}

const speciesSchema = new Schema<ISpecies>(
  {
    name: {
      type: String,
      required: [true, 'El nombre de la especie es requerido'],
      unique: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const Species = model<ISpecies>('Species', speciesSchema);