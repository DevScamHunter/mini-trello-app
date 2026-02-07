import { http } from "./http";
import type { Task } from "../features/board/ui/taskdetails/task.type";

type CreateTaskInput = {
  title: string;
  description?: string;
  status?: Task["status"];
  priority?: Task["priority"];
  dueDate?: number | null;
};

type UpdateTaskInput = Partial<CreateTaskInput> & {
  position?: number;
};

function taskBasePath(boardId: string, cardId: string) {
  return `/boards/${boardId}/cards/${cardId}/tasks`;
}

export async function getTasksByCard(boardId: string, cardId: string) {
  const res = await http.get<Task[]>(taskBasePath(boardId, cardId));
  return res.data;
}

export async function createTaskInCard(
  boardId: string,
  cardId: string,
  input: CreateTaskInput,
) {
  const res = await http.post<Task>(taskBasePath(boardId, cardId), input);
  return res.data;
}

export async function updateTaskInCard(
  boardId: string,
  cardId: string,
  taskId: string,
  input: UpdateTaskInput,
) {
  const res = await http.put<Task>(
    `${taskBasePath(boardId, cardId)}/${taskId}`,
    input,
  );
  return res.data;
}

export async function deleteTaskInCard(
  boardId: string,
  cardId: string,
  taskId: string,
) {
  const res = await http.delete<{ success: true }>(
    `${taskBasePath(boardId, cardId)}/${taskId}`,
  );
  return res.data;
}
