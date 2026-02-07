export type CardStatus = "todo" | "doing" | "done";

export type Card = {
  boardId: string;
  name: string;
  description: string;
  status: CardStatus;
  memberIds: string[];
  createdAt: number;
  updatedAt: number;
};
