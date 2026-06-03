import { Router } from 'express';
import { updateTaskStatus } from '../controllers/taskController.js';

const router = Router();

router.patch('/:taskId/status', updateTaskStatus);

export default router;
