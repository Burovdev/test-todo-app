import { Router } from 'express';

import { TaskRouter } from './task/routers/task.route';

export const AppRouter: Router = Router();

AppRouter.use('/tasks', TaskRouter);

AppRouter.get('/', (req, res) => {
  res.status(200).json({ msg: 'Ready' });
});
