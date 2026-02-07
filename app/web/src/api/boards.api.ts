import { http } from "./http";

export type BoardDto = {
  id: string;
  name: string;
  description: string;
};

export const boardsApi = {
  getAll(): Promise<BoardDto[]> {
    return http.get("/boards").then((r) => r.data);
  },

  create(input: { name: string; description: string }): Promise<BoardDto> {
    return http.post("/boards", input).then((r) => r.data);
  },
};
