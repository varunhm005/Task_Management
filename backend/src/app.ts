import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import taskRoutes from './routes/taskRoutes';
import { notFoundHandler, globalErrorHandler } from './middleware/errorHandler';

const app = express();

app.use(helmet());
app.use(cors({ origin: /^http:\/\/localhost:(5173|5174|5175|5176)$/ }));
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true }));

app.get('/health', (_req, res) => res.json({ status: 'ok', timestamp: new Date().toISOString() }));

app.use('/api/tasks', taskRoutes);

app.use(notFoundHandler);
app.use(globalErrorHandler);

export default app;
