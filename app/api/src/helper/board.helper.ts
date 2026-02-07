import { getFirestore } from "../config/firebase";
import type { Board } from "../model/boards.model";

export type BoardServiceError = "BOARD_NOT_FOUND" | "FORBIDDEN";
export function nowMs(): number {
  return Date.now();
}

export function normalizeText(value: string): string {
  return value.trim();
}

export function boardsCol() {
  let db = getFirestore();
  return db.collection("boards");
}

export async function requireBoardMember(
  boardId: string,
  userId: string,
): Promise<
  { ok: true; board: Board } | { ok: false; error: BoardServiceError }
> {
  let snap = await boardsCol().doc(boardId).get();
  if (!snap.exists) return { ok: false, error: "BOARD_NOT_FOUND" };

  let board = snap.data() as Board;

  if (!board.memberIds?.includes(userId)) {
    return { ok: false, error: "FORBIDDEN" };
  }

  return { ok: true, board };
}

export async function requireBoardOwner(
  boardId: string,
  userId: string,
): Promise<
  { ok: true; board: Board } | { ok: false; error: BoardServiceError }
> {
  let snap = await boardsCol().doc(boardId).get();
  if (!snap.exists) return { ok: false, error: "BOARD_NOT_FOUND" };

  let board = snap.data() as Board;

  if (board.ownerId !== userId) {
    return { ok: false, error: "FORBIDDEN" };
  }

  return { ok: true, board };
}

export function toBoardSummary(boardId: string, board: Board) {
  return { id: boardId, name: board.name, description: board.description };
}
