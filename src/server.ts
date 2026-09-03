import 'dotenv/config';
import app from './app.js';
import { connectDB } from './lib/mongoose.js';
import logger from './config/logger.js';

const PORT = process.env.PORT || 3000;

async function startServer() {
  await connectDB();
  app.listen(PORT, () => {
    logger.info(`✅ Servidor corriendo en http://localhost:${PORT}`);
    // ... resto del código
  });
}

startServer();