import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../app.js';

describe('Counselor Student Action Center API Integration Tests', () => {
  
  it('GET / should return hello world', async () => {
    const res = await request(app).get('/');
    expect(res.status).toBe(200);
    expect(res.text).toBe('Hello world');
    expect(res.headers['x-request-id']).toBeDefined();
  });

  describe('GET /students/:id/action-center', () => {
    it('should return 200 with student, tasks, messages, and unreadMessagesCount', async () => {
      const res = await request(app).get('/students/stu_001/action-center');
      expect(res.status).toBe(200);
      expect(res.headers['x-request-id']).toBeDefined();
      
      const body = res.body;
      expect(body).toHaveProperty('student');
      expect(body).toHaveProperty('tasks');
      expect(body).toHaveProperty('messages');
      expect(body).toHaveProperty('unreadMessagesCount');
      
      expect(body.student.id).toBe('stu_001');
      expect(body.student.name).toBe('Maya Patel');
      expect(body.tasks.length).toBeGreaterThan(0);
      expect(body.unreadMessagesCount).toBeTypeOf('number');
    });

    it('should return 404 for an invalid student id', async () => {
      const res = await request(app).get('/students/stu_999/action-center');
      expect(res.status).toBe(404);
      expect(res.body).toHaveProperty('error', 'Student not found');
    });
  });

  describe('PATCH /tasks/:taskId/status', () => {
    it('should update task status and return updated task', async () => {
      const res = await request(app)
        .patch('/tasks/tsk_001/status')
        .send({ status: 'completed' });
        
      expect(res.status).toBe(200);
      expect(res.body.id).toBe('tsk_001');
      expect(res.body.status).toBe('completed');
      expect(res.body).toHaveProperty('updatedAt');
    });

    it('should return 400 for an invalid status payload', async () => {
      const res = await request(app)
        .patch('/tasks/tsk_001/status')
        .send({ status: 'invalid_status_value' });
        
      expect(res.status).toBe(400);
      expect(res.body).toHaveProperty('error');
    });

    it('should return 404 for updating a non-existent task', async () => {
      const res = await request(app)
        .patch('/tasks/tsk_999/status')
        .send({ status: 'in_progress' });
        
      expect(res.status).toBe(404);
      expect(res.body).toHaveProperty('error', 'Task not found');
    });
  });
});
