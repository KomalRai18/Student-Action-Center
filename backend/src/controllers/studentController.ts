import type { Request, Response } from 'express';
import { students, tasks, messages } from '../mock-data.js';

export const getStudentActionCenter = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    // Find the student
    const student = students.find((s) => s.id === id);
    if (!student) {
      res.status(404).json({ error: 'Student not found' });
      return;
    }

    // Filter tasks for this student
    const studentTasks = tasks.filter((t) => t.studentId === id);

    // Filter messages for this student
    const studentMessages = messages.filter((m) => m.studentId === id);

    // Count unread messages
    const unreadMessagesCount = studentMessages.filter((m) => !m.read).length;

    res.json({
      student,
      tasks: studentTasks,
      unreadMessagesCount,
      messages: studentMessages,
    });
  } catch (error: any) {
    console.error('Error fetching student action center:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
