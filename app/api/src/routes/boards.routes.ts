import { Router } from 'express';
import { requireAuth } from '../middlewares/auth.middleware';
import {
  createBoardHandler,
  listBoardsHandler,
  getBoardHandler,
  updateBoardHandler,
  deleteBoardHandler,
} from '../controller/boards.controller';

export let boardsRoutes = Router();

boardsRoutes.use(requireAuth);

boardsRoutes.post('/', createBoardHandler);
boardsRoutes.get('/', listBoardsHandler);
boardsRoutes.get('/:id', getBoardHandler);
boardsRoutes.put('/:id', updateBoardHandler);
boardsRoutes.delete('/:id', deleteBoardHandler);
