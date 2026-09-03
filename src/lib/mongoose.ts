import mongoose from 'mongoose';
import logger from '../config/logger.js';
import 'dotenv/config';

export async function connectDB(): Promise<void> {
  try {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      throw new Error('MONGODB_URI no está definida en .env');
    }
    const conn = await mongoose.connect(uri);
    logger.info(`✅ MongoDB conectado: ${conn.connection.host}`);
  } catch (error) {
    logger.error(`❌ Error conectando a MongoDB: ${error}`);
    process.exit(1);
  }
}