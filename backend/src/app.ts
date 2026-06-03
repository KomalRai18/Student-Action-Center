import express, { urlencoded } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import studentRoutes from './routes/studentRoutes.js';
import taskRoutes from './routes/taskRoutes.js';
import { requestIdMiddleware } from './middleware/requestId.js';
import { loggerMiddleware } from './middleware/logger.js';
import { errorHandlerMiddleware } from './middleware/errorHandler.js';

const app = express();
dotenv.config({ path: './.env' });

app.use(requestIdMiddleware);
app.use(loggerMiddleware);
app.use(cors());
app.use(express.json());
app.use(urlencoded({ extended: true }));

app.use('/students', studentRoutes);
app.use('/tasks', taskRoutes);

app.get('/', (req, res) => {
  res.send('Hello world');
});

// Global Error Handler
app.use(errorHandlerMiddleware);

export default app;
