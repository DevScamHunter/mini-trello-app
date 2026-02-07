import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { env } from './config/env';
import tasksRoutes from './routes/tasks.routes';
import { authRoutes } from './routes/auth.routes';
import { healthRoutes } from './routes/health.routes';
import { notFoundMiddleware, errorMiddleware } from './middlewares/error.middleware';
import { boardsRoutes } from './routes/boards.routes';
import { cardsRoutes } from './routes/cards.routes';

export function buildApp() {
  let app = express();

  app.use(helmet());
  app.use(cors({ origin: env.WEB_ORIGIN, credentials: true }));
  app.use(express.json({ limit: '1mb' }));
  app.use(morgan('dev'));

  app.use('/health', healthRoutes);
  app.use('/auth', authRoutes);
  app.use('/boards', boardsRoutes);
  app.use('/boards/:boardId/cards', cardsRoutes);
  app.use(tasksRoutes);
  app.use(notFoundMiddleware);
  app.use(errorMiddleware);

  return app;
}
