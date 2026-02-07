import type { Board } from "../model/boards.model";
import {
  boardsCol,
  nowMs,
  normalizeText,
  requireBoardMember,
  requireBoardOwner,
  toBoardSummary,
  type BoardServiceError,
} from "../helper/board.helper";

type CreateBoardInput = { name: string; description: string; ownerId: string };
type UpdateBoardInput = { name: string; description: string };

export async function createBoard(
  input: CreateBoardInput,
): Promise<{ id: string; name: string; description: string }> {
  let ref = boardsCol().doc();
  let now = nowMs();

  let newBoard: Board = {
    name: normalizeText(input.name),
    description: normalizeText(input.description),
    ownerId: input.ownerId,
    memberIds: [input.ownerId],
    createdAt: now,
    updatedAt: now,
  };

  await ref.set(newBoard);

  return toBoardSummary(ref.id, newBoard);
}

export async function getBoardsOfUser(
  userId: string,
): Promise<Array<{ id: string; name: string; description: string }>> {
  let snap = await boardsCol()
    .where("memberIds", "array-contains", userId)
    .get();

  return snap.docs.map((doc) => toBoardSummary(doc.id, doc.data() as Board));
}

export async function getBoardDetail(
  boardId: string,
  userId: string,
): Promise<
  null | BoardServiceError | { id: string; name: string; description: string }
> {
  let guard = await requireBoardMember(boardId, userId);
  if (!guard.ok) return guard.error;

  return toBoardSummary(boardId, guard.board);
}

export async function updateBoardDetail(
  boardId: string,
  userId: string,
  input: UpdateBoardInput,
): Promise<
  null | BoardServiceError | { id: string; name: string; description: string }
> {
  let guard = await requireBoardOwner(boardId, userId);
  if (!guard.ok) return guard.error;

  let nextName = normalizeText(input.name);
  let nextDescription = normalizeText(input.description);

  await boardsCol().doc(boardId).update({
    name: nextName,
    description: nextDescription,
    updatedAt: nowMs(),
  });

  return { id: boardId, name: nextName, description: nextDescription };
}

export async function deleteBoard(
  boardId: string,
  userId: string,
): Promise<null | BoardServiceError | { success: true }> {
  let guard = await requireBoardOwner(boardId, userId);
  if (!guard.ok) return guard.error;

  await boardsCol().doc(boardId).delete();
  return { success: true };
}
