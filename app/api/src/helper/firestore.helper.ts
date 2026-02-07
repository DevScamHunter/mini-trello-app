import { getFirestore } from "../../src/config/firebase";
import type { Board } from "../../src/model/boards.model";

export type ServiceError =
  | "BOARD_NOT_FOUND"
  | "FORBIDDEN"
  | "CARD_NOT_FOUND"
  | "CARD_NOT_IN_BOARD";

export type ServiceResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: ServiceError };

export function nowMs(): number {
  return Date.now();
}

export async function requireBoardMember(
  boardId: string,
  userId: string,
): Promise<ServiceResult<Board>> {
  let db = getFirestore();
  let boardSnap = await db.collection("boards").doc(boardId).get();
  if (!boardSnap.exists) return { ok: false, error: "BOARD_NOT_FOUND" };
  let board = boardSnap.data() as Board;
  if (!board.memberIds?.includes(userId)) {
    return { ok: false, error: "FORBIDDEN" };
  }
  return { ok: true, data: board };
}

export async function getCardDoc(cardId: string) {
  let db = getFirestore();
  return db.collection("cards").doc(cardId);
}
