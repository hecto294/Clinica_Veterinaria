import express from 'express';
import cookieParser from 'cookie-parser';
import authRouter from './routes/auth.routes.js';
import userRouter from './routes/user.routes.js';
import animalRouter from './routes/animal.routes.js';
import speciesRouter from './routes/species.routes.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { notFoundHandler } from './middlewares/notFound.js';
import { helmetConfig, corsConfig, generalLimiter } from './config/security.js';

const app = express();

// ✅ Seguridad
app.use(helmetConfig);
app.use(corsConfig);
app.use(generalLimiter);

// ✅ Parsers
app.use(express.json({ limit: '10kb' }));
app.use(cookieParser());

// ✅ Sanitización manual contra NoSQL injection
app.use((req, res, next) => {
  if (req.body) {
    const sanitize = (obj: any): any => {
      if (typeof obj !== 'object' || obj === null) return obj;
      if (Array.isArray(obj)) return obj.map(sanitize);

      const sanitized: any = {};
      for (const key of Object.keys(obj)) {
        if (key.startsWith('$') || key.includes('.')) {
          continue;
        }
        sanitized[key] = sanitize(obj[key]);
      }
      return sanitized;
    };
    req.body = sanitize(req.body);
  }
  next();
});

// ✅ Rutas
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/users', userRouter);
app.use('/api/v1/animals', animalRouter);
app.use('/api/v1/species', speciesRouter);

// ✅ Errores
app.use(notFoundHandler);
app.use(errorHandler);

export default app;