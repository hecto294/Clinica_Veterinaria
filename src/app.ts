import express from 'express';
import cookieParser from 'cookie-parser';
import authRouter from './routes/auth.routes.js';
import animalRouter from './routes/animal.routes.js';
import speciesRouter from './routes/species.routes.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { notFoundHandler } from './middlewares/notFound.js';

const app = express();

app.use(express.json());
app.use(cookieParser());

// Rutas de autenticación (públicas)
app.use('/api/v1/auth', authRouter);

// Rutas protegidas
app.use('/api/v1/animals', animalRouter);
app.use('/api/v1/species', speciesRouter);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;