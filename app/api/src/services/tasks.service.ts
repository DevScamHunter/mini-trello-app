import { FieldValue } from "firebase-admin/firestore";
import { getFirestore } from "../config/firebase";
import { Task, TaskPriority, TaskStatus } from "../model/task.model";

type CreateTaskInput = {
  title: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  deadline?: string;
};

type UpdateTaskInput = Partial<{
  title: string;
  description: string;
  status: TaskStatus;
  position: number;
  priority: TaskPriority;
  deadline: string;
}>;

export class TasksService {
  private readonly collectionName = "tasks";
  private tasksCol() {
    let db = getFirestore();
    return db.collection(this.collectionName);
  }

  private buildTaskDocId() {
    return this.tasksCol().doc().id;
  }

  private isBelongToCard(task: Task, boardId: string, cardId: string) {
    return task.boardId === boardId && task.cardId === cardId;
  }

  private normalizeCreateInput(input: CreateTaskInput) {
    return {
      title: input.title.trim(),
      description: (input.description ?? "").trim(),
      status: input.status ?? "backlog",
      priority: input.priority ?? "medium",
      deadline: input.deadline,
    };
  }

  private async getTaskOrNull(
    boardId: string,
    cardId: string,
    taskId: string,
  ): Promise<Task | null> {
    let doc = await this.tasksCol().doc(taskId).get();
    if (!doc.exists) return null;

    let task = doc.data() as Task;
    if (!this.isBelongToCard(task, boardId, cardId)) return null;

    return task;
  }

  async getTasksByCard(boardId: string, cardId: string): Promise<Task[]> {
    let snapshot = await this.tasksCol()
      .where("boardId", "==", boardId)
      .where("cardId", "==", cardId)
      .orderBy("status")
      .orderBy("position")
      .get();

    return snapshot.docs.map((d) => d.data() as Task);
  }

  async createTask(
    boardId: string,
    cardId: string,
    ownerId: string,
    input: CreateTaskInput,
  ): Promise<Task> {
    let normalized = this.normalizeCreateInput(input);
    let taskId = this.buildTaskDocId();
    let docRef = this.tasksCol().doc(taskId);

    let newTask: Task = {
      id: taskId,
      boardId,
      cardId,
      ownerId,
      title: normalized.title,
      description: normalized.description,
      status: normalized.status,
      position: Date.now(),
      priority: normalized.priority,
      deadline: normalized.deadline,
      assigneeIds: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    await docRef.set({
      ...newTask,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    });

    return newTask;
  }

  async getTaskDetail(
    boardId: string,
    cardId: string,
    taskId: string,
  ): Promise<Task | null> {
    return this.getTaskOrNull(boardId, cardId, taskId);
  }
  async updateTask(
    boardId: string,
    cardId: string,
    taskId: string,
    input: UpdateTaskInput,
  ): Promise<Task | null> {
    let current = await this.getTaskOrNull(boardId, cardId, taskId);
    if (!current) return null;

    let patch: Record<string, unknown> = {
      ...input,
      updatedAt: FieldValue.serverTimestamp(),
    };

    await this.tasksCol().doc(taskId).update(patch);

    return this.getTaskOrNull(boardId, cardId, taskId);
  }

  async deleteTask(
    boardId: string,
    cardId: string,
    taskId: string,
  ): Promise<boolean> {
    let current = await this.getTaskOrNull(boardId, cardId, taskId);
    if (!current) return false;

    await this.tasksCol().doc(taskId).delete();
    return true;
  }

  async addAssignee(
    boardId: string,
    cardId: string,
    taskId: string,
    memberId: string,
  ): Promise<Task | null> {
    let current = await this.getTaskOrNull(boardId, cardId, taskId);
    if (!current) return null;

    await this.tasksCol()
      .doc(taskId)
      .update({
        assigneeIds: FieldValue.arrayUnion(memberId),
        updatedAt: FieldValue.serverTimestamp(),
      });

    return this.getTaskOrNull(boardId, cardId, taskId);
  }

  async removeAssignee(
    boardId: string,
    cardId: string,
    taskId: string,
    memberId: string,
  ): Promise<Task | null> {
    let current = await this.getTaskOrNull(boardId, cardId, taskId);
    if (!current) return null;

    await this.tasksCol()
      .doc(taskId)
      .update({
        assigneeIds: FieldValue.arrayRemove(memberId),
        updatedAt: FieldValue.serverTimestamp(),
      });

    return this.getTaskOrNull(boardId, cardId, taskId);
  }
}
