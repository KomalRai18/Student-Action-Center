import { Router } from 'express';
import { getStudentActionCenter } from '../controllers/studentController.js';

const router = Router();

router.get('/:id/action-center', getStudentActionCenter);

export default router;
