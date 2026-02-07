import { http } from "./http";

export type CardDto = {
  id: string;
  boardId: string;
  name: string;
  description: string;
  position: number;
  status?: "todo" | "doing" | "done";
};

export type CreateCardInput = {
  boardId: string;
  name: string;
  status: string;
  description: string;
};

export const cardsApi = {
  getByBoard(boardId: string): Promise<CardDto[]> {
    return http.get(`/boards/${boardId}/cards`).then((r) => r.data);
  },

  create(input: CreateCardInput): Promise<CardDto> {
    return http
      .post(`/boards/${input.boardId}/cards`, {
        name: input.name,
        description: input.description,
        status: input.status,
      })
      .then((r) => r.data);
  },
  update(
    boardId: string,
    cardId: string,
    input: { name?: string; description?: string; status?: string },
  ): Promise<CardDto> {
    return http
      .put(`/boards/${boardId}/cards/${cardId}`, input)
      .then((r) => r.data);
  },
};
