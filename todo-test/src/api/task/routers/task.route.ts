import { Router } from 'express';
import { catchHandler } from 'src/core/middlewares/catch.middleware';
import { validateRequestBody, validateRequestParams } from 'zod-express-middleware';

import { TaskController } from '../controllers/task.controller';
import { CreateTaskDto } from '../dto/create-task.dto';
import { GetTaskDto } from '../dto/get-task.dto';
import { UpdateTaskDto } from '../dto/update-task.dto';

export const TaskRouter: Router = Router();

const taskController = new TaskController();

TaskRouter.get('/', catchHandler(taskController.getTasks.bind(taskController)));

TaskRouter.get('/:id', validateRequestParams(GetTaskDto), catchHandler(taskController.getTask.bind(taskController)));

TaskRouter.post('/', validateRequestBody(CreateTaskDto), catchHandler(taskController.createTask.bind(taskController)));

TaskRouter.patch(
  '/:id',
  validateRequestParams(GetTaskDto),
  validateRequestBody(UpdateTaskDto),
  catchHandler(taskController.updateTask.bind(taskController))
);

TaskRouter.delete(
  '/:id',
  validateRequestParams(GetTaskDto),
  catchHandler(taskController.deleteTask.bind(taskController))
);
