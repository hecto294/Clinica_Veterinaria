import { Schema, model, Document, Types } from 'mongoose';

export interface IAnimal extends Document {
  name: string;
  speciesId: Types.ObjectId;
  breed: string;
  age: number;
  weight: number;
  ownerId: number;
  active: boolean;
  medicalHistory: string[];
  lastVisit?: Date;
}

const animalSchema = new Schema<IAnimal>(
  {
    name: {
      type: String,
      required: [true, 'El nombre es requerido'],
      trim: true,
    },
    speciesId: {
      type: Schema.Types.ObjectId,
      ref: 'Species',
      required: [true, 'La especie es requerida'],
    },
    breed: {
      type: String,
      required: [true, 'La raza es requerida'],
      trim: true,
    },
    age: {
      type: Number,
      required: true,
      min: 0,
    },
    weight: {
      type: Number,
      required: true,
      min: 0,
    },
    ownerId: {
      type: Number,
      required: true,
    },
    active: {
      type: Boolean,
      default: true,
    },
    medicalHistory: {
      type: [String],
      default: [],
    },
    lastVisit: {
      type: Date,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

animalSchema.index({ speciesId: 1 });
animalSchema.index({ name: 1 });

export const Animal = model<IAnimal>('Animal', animalSchema);