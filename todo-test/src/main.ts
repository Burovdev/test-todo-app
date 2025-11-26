import cors from 'cors';
import express, { Express } from 'express';
import createError from 'http-errors';

import { AppRouter } from './api/app-router';
import { globalErrorHandler } from './core/middlewares/error.middleware';
import { env } from './env';

const app: Express = express();

app.use(
  cors({
    origin: env.CORS_ORIGINS,
    methods: env.CORS_METHODS,
    allowedHeaders: env.CORS_ALLOWED_HEADERS,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', AppRouter);

// 404 handler
app.use((req, res, next) => {
  next(createError.NotFound(`Cannot ${req.method} ${req.path}`));
});

app.use(globalErrorHandler);

export { app };
