import express, { Express, Request, Response, NextFunction } from 'express';
import speciesRouter from './routes/species.routes.js';
import animalRouter from './routes/animal.routes.js';  // ← Cambiado de animals a animal
import { errorHandler } from './middlewares/errorHandler.js';
import { notFoundHandler } from './middlewares/notFound.js';

const app: Express = express();

app.use(express.json());

app.use('/api/v1/species', speciesRouter);
app.use('/api/v1/animal', animalRouter);  // ← Cambiado de animals a animal

app.use(notFoundHandler);
app.use(errorHandler);

export default app;