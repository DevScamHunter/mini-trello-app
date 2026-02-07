import { Router } from 'express';
import { requireAuth } from '../middlewares/auth.middleware';
import { TasksController } from '../controller/tasks.controller';

const router = Router();
const controller = new TasksController();

router.get('/boards/:boardId/cards/:id/tasks', requireAuth, controller.getTasks.bind(controller));
router.post('/boards/:boardId/cards/:id/tasks', requireAuth, controller.createTask.bind(controller));

router.get('/boards/:boardId/cards/:id/tasks/:taskId', requireAuth, controller.getTaskDetail.bind(controller));
router.put('/boards/:boardId/cards/:id/tasks/:taskId', requireAuth, controller.updateTask.bind(controller));
router.delete('/boards/:boardId/cards/:id/tasks/:taskId', requireAuth, controller.deleteTask.bind(controller));

router.post('/boards/:boardId/cards/:id/tasks/:taskId/assign', requireAuth, controller.assignMember.bind(controller));
router.get('/boards/:boardId/cards/:id/tasks/:taskId/assign', requireAuth, controller.getAssignees.bind(controller));
router.delete('/boards/:boardId/cards/:id/tasks/:taskId/assign/:memberId', requireAuth, controller.unassignMember.bind(controller));

export default router;
