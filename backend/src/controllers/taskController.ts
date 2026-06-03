import type { Request, Response } from 'express';
import { tasks } from '../mock-data.js';

export const updateTaskStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const { taskId } = req.params;
    const { status } = req.body;

    // Validate request body
    if (!status || !['todo', 'in_progress', 'completed'].includes(status)) {
      res.status(400).json({ error: 'Invalid or missing task status. Allowed values: "todo", "in_progress", "completed".' });
      return;
    }

    // Find the task
    const task = tasks.find((t) => t.id === taskId);
    if (!task) {
      res.status(404).json({ error: 'Task not found' });
      return;
    }

    // Update status and updatedAt
    task.status = status as 'todo' | 'in_progress' | 'completed';
    task.updatedAt = new Date().toISOString();

    res.json(task);
  } catch (error: any) {
    console.error('Error updating task status:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
