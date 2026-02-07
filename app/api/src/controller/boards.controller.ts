import { Response } from 'express';
import type { AuthedRequest } from '../middlewares/auth.middleware';
import {
  createBoard,
  getBoardsOfUser,
  getBoardDetail,
  updateBoardDetail,
  deleteBoard,
} from '../services/boards.service';

export async function createBoardHandler(req: AuthedRequest, res: Response) {
  let name = String(req.body?.name || '').trim();
  let description = String(req.body?.description || '').trim();

  if (!name) return res.status(400).json({ error: 'name is required' });

  let result = await createBoard({
    name,
    description,
    ownerId: req.authUser!.userId,
  });

  return res.status(201).json(result);
}

export async function listBoardsHandler(req: AuthedRequest, res: Response) {
  let boards = await getBoardsOfUser(req.authUser!.userId);
  return res.json(boards);
}

export async function getBoardHandler(req: AuthedRequest, res: Response) {
  let boardId = String(req.params.id);

  let result = await getBoardDetail(boardId, req.authUser!.userId);

  if (result === null) return res.status(404).json({ error: 'Board not found' });
  if (result === 'FORBIDDEN') return res.status(403).json({ error: 'Forbidden' });

  return res.json(result);
}

export async function updateBoardHandler(req: AuthedRequest, res: Response) {
  let boardId = String(req.params.id);
  let name = String(req.body?.name || '').trim();
  let description = String(req.body?.description || '').trim();

  if (!name) return res.status(400).json({ error: 'name is required' });

  let result = await updateBoardDetail(boardId, req.authUser!.userId, { name, description });

  if (result === null) return res.status(404).json({ error: 'Board not found' });
  if (result === 'FORBIDDEN') return res.status(403).json({ error: 'Forbidden' });

  return res.json(result);
}

export async function deleteBoardHandler(req: AuthedRequest, res: Response) {
  let boardId = String(req.params.id);

  let result = await deleteBoard(boardId, req.authUser!.userId);

  if (result === null) return res.status(404).json({ error: 'Board not found' });
  if (result === 'FORBIDDEN') return res.status(403).json({ error: 'Forbidden' });

  return res.status(204).send();
}
