import app from './app.js';
import { connectDB } from './lib/mongoose.js';
import logger from './config/logger.js';

const PORT = process.env.PORT || 3000;

async function startServer() {
  await connectDB();
  app.listen(PORT, () => {
    logger.info(`✅ Servidor corriendo en http://localhost:${PORT}`);
    logger.info(`📋 Endpoints:`);
    logger.info(`  GET    /api/v1/species`);
    logger.info(`  GET    /api/v1/species/:id`);
    logger.info(`  POST   /api/v1/species`);
    logger.info(`  PUT    /api/v1/species/:id`);
    logger.info(`  DELETE /api/v1/species/:id`);
    logger.info(`  GET    /api/v1/animals`);
    logger.info(`  GET    /api/v1/animals/:id`);
    logger.info(`  POST   /api/v1/animals`);
    logger.info(`  PUT    /api/v1/animals/:id`);
    logger.info(`  DELETE /api/v1/animals/:id`);
  });
}

startServer();