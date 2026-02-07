import { Response } from "express";
import type { AuthedRequest } from "../middlewares/auth.middleware";
import {
  listCardsService,
  createCardService,
  getCardDetailService,
  updateCardService,
  deleteCardService,
  listCardsByUserService,
} from "../services/cards.service";

function badRequest(res: Response, message: string) {
  return res.status(400).json({ error: message });
}

function mapServiceError(res: Response, result: any) {
  if (result === "BOARD_NOT_FOUND")
    return res.status(404).json({ error: "Board not found" });
  if (result === "FORBIDDEN")
    return res.status(403).json({ error: "Forbidden" });
  if (result === "CARD_NOT_IN_BOARD")
    return res.status(400).json({ error: "Card not in board" });
  return null;
}

export async function listCardsHandler(req: AuthedRequest, res: Response) {
  let boardId = String(req.params.boardId);

  let result = await listCardsService(boardId, req.authUser!.userId);
  let mapped = mapServiceError(res, result);
  if (mapped) return mapped;

  return res.json(result);
}

export async function createCardHandler(req: AuthedRequest, res: Response) {
  let boardId = String(req.params.boardId);
  let name = String(req.body?.name || "").trim();
  let description = String(req.body?.description || "").trim();
  let status = req.body?.status;
  if (!name) return badRequest(res, "name is required");

  let result = await createCardService(boardId, req.authUser!.userId, {
    name,
    description,
    status,
  });
  let mapped = mapServiceError(res, result);
  if (mapped) return mapped;

  return res.status(201).json(result);
}

export async function getCardHandler(req: AuthedRequest, res: Response) {
  let boardId = String(req.params.boardId);
  let cardId = String(req.params.id);

  let result = await getCardDetailService(
    boardId,
    cardId,
    req.authUser!.userId,
  );
  let mapped = mapServiceError(res, result);
  if (mapped) return mapped;

  if (result === null) return res.status(404).json({ error: "Card not found" });

  return res.json(result);
}

export async function updateCardHandler(req: AuthedRequest, res: Response) {
  let boardId = String(req.params.boardId);
  let cardId = String(req.params.id);

  let name = String(req.body?.name || "").trim();
  let description = String(req.body?.description || "").trim();
  let status = req.body?.status;

  if (!name) return badRequest(res, "name is required");

  let result = await updateCardService(boardId, cardId, req.authUser!.userId, {
    name,
    description,
    status,
  });
  let mapped = mapServiceError(res, result);
  if (mapped) return mapped;

  if (result === null) return res.status(404).json({ error: "Card not found" });

  return res.json(result);
}

export async function deleteCardHandler(req: AuthedRequest, res: Response) {
  let boardId = String(req.params.boardId);
  let cardId = String(req.params.id);

  let result = await deleteCardService(boardId, cardId, req.authUser!.userId);
  let mapped = mapServiceError(res, result);
  if (mapped) return mapped;

  if (result === null) return res.status(404).json({ error: "Card not found" });

  return res.status(204).send();
}

export async function listCardsByUserHandler(
  req: AuthedRequest,
  res: Response,
) {
  let boardId = String(req.params.boardId);
  let targetUserId = String(req.params.user_id);

  let result = await listCardsByUserService(
    boardId,
    targetUserId,
    req.authUser!.userId,
  );
  let mapped = mapServiceError(res, result);
  if (mapped) return mapped;

  return res.json(result);
}
