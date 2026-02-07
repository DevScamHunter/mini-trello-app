import { getFirestore } from "../config/firebase";
import type { Card } from "../model/cards.model";
import {
  nowMs,
  requireBoardMember,
  type ServiceError,
  type ServiceResult,
} from "../../src/helper/firestore.helper";

type CardSummary = {
  id: string;
  name: string;
  description: string;
  status: "todo" | "doing" | "done";
};
type CardDetail = CardSummary;

type CreateCardInput = {
  name: string;
  description: string;
  status?: "todo" | "doing" | "done";
};
type UpdateCardInput = {
  name: string;
  description: string;
  status?: "todo" | "doing" | "done";
};

function toCardSummary(cardId: string, card: Card): CardSummary {
  return {
    id: cardId,
    name: card.name,
    description: card.description,
    status: card.status ?? "todo",
  };
}

async function getCardInBoardOrNull(
  boardId: string,
  cardId: string,
): Promise<ServiceResult<Card>> {
  let db = getFirestore();
  let snap = await db.collection("cards").doc(cardId).get();

  if (!snap.exists) return { ok: false, error: "CARD_NOT_FOUND" };

  let card = snap.data() as Card;

  if (card.boardId !== boardId)
    return { ok: false, error: "CARD_NOT_IN_BOARD" };

  return { ok: true, data: card };
}

export async function listCardsService(
  boardId: string,
  userId: string,
): Promise<ServiceError | CardSummary[]> {
  let guard = await requireBoardMember(boardId, userId);
  if (!guard.ok) return guard.error;

  let db = getFirestore();
  let snap = await db.collection("cards").where("boardId", "==", boardId).get();

  return snap.docs.map((doc) => toCardSummary(doc.id, doc.data() as Card));
}

export async function createCardService(
  boardId: string,
  userId: string,
  input: CreateCardInput,
): Promise<ServiceError | CardSummary> {
  let guard = await requireBoardMember(boardId, userId);
  if (!guard.ok) return guard.error;
  let db = getFirestore();
  let ref = db.collection("cards").doc();
  let createdAt = nowMs();
  let newCard: Card = {
    boardId,
    name: input.name.trim(),
    status: input.status ?? "todo",
    description: input.description?.trim?.() ?? input.description,
    memberIds: [userId],
    createdAt,
    updatedAt: createdAt,
  };

  await ref.set(newCard);

  return toCardSummary(ref.id, newCard);
}

export async function getCardDetailService(
  boardId: string,
  cardId: string,
  userId: string,
): Promise<ServiceError | null | CardDetail> {
  let guard = await requireBoardMember(boardId, userId);
  if (!guard.ok) return guard.error;

  let cardRes = await getCardInBoardOrNull(boardId, cardId);
  if (!cardRes.ok) {
    if (cardRes.error === "CARD_NOT_FOUND") return null;
    return cardRes.error;
  }

  return toCardSummary(cardId, cardRes.data);
}

export async function updateCardService(
  boardId: string,
  cardId: string,
  userId: string,
  input: UpdateCardInput,
): Promise<ServiceError | null | CardSummary> {
  let guard = await requireBoardMember(boardId, userId);
  if (!guard.ok) return guard.error;

  let db = getFirestore();
  let ref = db.collection("cards").doc(cardId);

  let cardRes = await getCardInBoardOrNull(boardId, cardId);
  if (!cardRes.ok) {
    if (cardRes.error === "CARD_NOT_FOUND") return null;
    return cardRes.error;
  }

  await ref.update({
    name: input.name.trim(),
    description: input.description?.trim?.() ?? input.description,
    ...(input.status ? { status: input.status } : {}),
    updatedAt: nowMs(),
  });

  return {
    id: cardId,
    name: input.name.trim(),
    description: input.description,
    status: cardRes.data.status ?? "todo",
  };
}

export async function deleteCardService(
  boardId: string,
  cardId: string,
  userId: string,
): Promise<ServiceError | null | { success: true }> {
  let guard = await requireBoardMember(boardId, userId);
  if (!guard.ok) return guard.error;

  let db = getFirestore();
  let ref = db.collection("cards").doc(cardId);

  let cardRes = await getCardInBoardOrNull(boardId, cardId);
  if (!cardRes.ok) {
    if (cardRes.error === "CARD_NOT_FOUND") return null;
    return cardRes.error;
  }

  await ref.delete();
  return { success: true };
}

export async function listCardsByUserService(
  boardId: string,
  targetUserId: string,
  requesterId: string,
): Promise<
  | ServiceError
  | Array<{
      id: string;
      name: string;
      description: string;
      tasks_count: number;
      list_member: string[];
      createdAt: number;
    }>
> {
  let guard = await requireBoardMember(boardId, requesterId);
  if (!guard.ok) return guard.error;

  let db = getFirestore();
  let snap = await db
    .collection("cards")
    .where("boardId", "==", boardId)
    .where("memberIds", "array-contains", targetUserId)
    .get();

  return snap.docs.map((doc) => {
    let card = doc.data() as Card;

    return {
      id: doc.id,
      name: card.name,
      description: card.description,
      tasks_count: 0,
      list_member: card.memberIds,
      createdAt: card.createdAt,
    };
  });
}
