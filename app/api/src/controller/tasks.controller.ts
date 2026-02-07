import { Response } from 'express';
import { AuthedRequest } from '../middlewares/auth.middleware';
import { TasksService } from '../services/tasks.service';
import { TaskPriority, TaskStatus } from '../model/task.model';

let tasksService = new TasksService();

function getActorUserId(req: AuthedRequest): string {
  let user: any = req.authUser;
  let candidate = user?.id ?? user?.userId ?? user?.uid ?? user?.email;

  if (typeof candidate === 'string' && candidate.trim()) return candidate.trim();
  return 'system';
}

function isTaskStatus(value: unknown): value is TaskStatus {
  return value === 'icebox'
    || value === 'backlog'
    || value === 'on_going'
    || value === 'review'
    || value === 'done';
}

function isTaskPriority(value: unknown): value is TaskPriority {
  return value === 'low' || value === 'medium' || value === 'high';
}

export class TasksController {
  async getTasks(req: AuthedRequest, res: Response) {
    let boardId = Array.isArray(req.params.boardId) ? req.params.boardId[0] : req.params.boardId;
    let cardId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

    let tasks = await tasksService.getTasksByCard(boardId, cardId);
    return res.json(tasks);
  }

  async createTask(req: AuthedRequest, res: Response) {
    let boardId = Array.isArray(req.params.boardId) ? req.params.boardId[0] : req.params.boardId;
    let cardId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

    let title = req.body?.title;
    let description = req.body?.description;
    let status = req.body?.status;
    let priority = req.body?.priority;
    let deadline = req.body?.deadline;

    if (typeof title !== 'string' || !title.trim()) {
      return res.status(400).json({ error: 'title is required' });
    }

    let ownerId = getActorUserId(req);

    let created = await tasksService.createTask(boardId, cardId, ownerId, {
      title: title.trim(),
      description: typeof description === 'string' ? description : undefined,
      status: isTaskStatus(status) ? status : undefined,
      priority: isTaskPriority(priority) ? priority : undefined,
      deadline: typeof deadline === 'string' ? deadline : undefined,
    });

    return res.status(201).json(created);
  }

  async getTaskDetail(req: AuthedRequest, res: Response) {
    let boardId = Array.isArray(req.params.boardId) ? req.params.boardId[0] : req.params.boardId;
    let cardId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    let taskId = Array.isArray(req.params.taskId) ? req.params.taskId[0] : req.params.taskId;

    let task = await tasksService.getTaskDetail(boardId, cardId, taskId);
    if (!task) return res.status(404).json({ error: 'Task not found' });

    return res.json(task);
  }

  async updateTask(req: AuthedRequest, res: Response) {
    let boardId = Array.isArray(req.params.boardId) ? req.params.boardId[0] : req.params.boardId;
    let cardId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    let taskId = Array.isArray(req.params.taskId) ? req.params.taskId[0] : req.params.taskId;

    let { title, description, status, position, priority, deadline } = req.body ?? {};
    let payload: any = {};

    if (typeof title === 'string') payload.title = title;
    if (typeof description === 'string') payload.description = description;

    if (isTaskStatus(status)) payload.status = status;
    if (typeof position === 'number' && Number.isFinite(position)) payload.position = position;

    if (isTaskPriority(priority)) payload.priority = priority;
    if (typeof deadline === 'string') payload.deadline = deadline;

    let updated = await tasksService.updateTask(boardId, cardId, taskId, payload);
    if (!updated) return res.status(404).json({ error: 'Task not found' });

    return res.json(updated);
  }

  async deleteTask(req: AuthedRequest, res: Response) {
    let boardId = Array.isArray(req.params.boardId) ? req.params.boardId[0] : req.params.boardId;
    let cardId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    let taskId = Array.isArray(req.params.taskId) ? req.params.taskId[0] : req.params.taskId;

    let ok = await tasksService.deleteTask(boardId, cardId, taskId);
    if (!ok) return res.status(404).json({ error: 'Task not found' });

    return res.status(204).send();
  }

  async assignMember(req: AuthedRequest, res: Response) {
    let boardId = Array.isArray(req.params.boardId) ? req.params.boardId[0] : req.params.boardId;
    let cardId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    let taskId = Array.isArray(req.params.taskId) ? req.params.taskId[0] : req.params.taskId;
    let memberId = req.body?.memberId;

    if (typeof memberId !== 'string' || !memberId.trim()) {
      return res.status(400).json({ error: 'memberId is required' });
    }

    let updated = await tasksService.addAssignee(boardId, cardId, taskId, memberId.trim());
    if (!updated) return res.status(404).json({ error: 'Task not found' });

    return res.status(201).json({ taskId: updated.id, memberId: memberId.trim() });
  }

  async getAssignees(req: AuthedRequest, res: Response) {
    let boardId = Array.isArray(req.params.boardId) ? req.params.boardId[0] : req.params.boardId;
    let cardId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    let taskId = Array.isArray(req.params.taskId) ? req.params.taskId[0] : req.params.taskId;

    let task = await tasksService.getTaskDetail(boardId, cardId, taskId);
    if (!task) return res.status(404).json({ error: 'Task not found' });

    let items = task.assigneeIds.map((memberId) => ({ taskId, memberId }));
    return res.json(items);
  }

  async unassignMember(req: AuthedRequest, res: Response) {
    let boardId = Array.isArray(req.params.boardId) ? req.params.boardId[0] : req.params.boardId;
    let cardId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    let taskId = Array.isArray(req.params.taskId) ? req.params.taskId[0] : req.params.taskId;
    let memberId = Array.isArray(req.params.memberId) ? req.params.memberId[0] : req.params.memberId;

    let updated = await tasksService.removeAssignee(boardId, cardId, taskId, memberId);
    if (!updated) return res.status(404).json({ error: 'Task not found' });

    return res.status(204).send();
  }
}
