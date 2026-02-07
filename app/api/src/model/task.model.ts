export type TaskStatus = 'icebox' | 'backlog' | 'on_going' | 'review' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  boardId: string;
  cardId: string;
  ownerId: string;
  title: string;
  description?: string;
  status: TaskStatus;
  position: number;
  priority: TaskPriority;
  deadline?: string;
  assigneeIds: string[];
  createdAt: string;
  updatedAt: string;
}
