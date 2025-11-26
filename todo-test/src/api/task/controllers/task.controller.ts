import { Request, Response } from 'express';
import { USuccessResponse } from 'src/core/utils/success-response-mapper.util';

import { taskService } from '../services/task.service';
import { TCreateTask } from '../types/create-task.type';

export class TaskController {
  private readonly taskService = taskService;

  async createTask(req: Request, res: Response) {
    const payload: TCreateTask = req.body;

    const createdTask = await this.taskService.createTask(payload);

    res.json(USuccessResponse(createdTask));
  }

  async getTasks(req: Request, res: Response) {
    const tasks = await this.taskService.getTasks();

    res.json(USuccessResponse(tasks));
  }

  async getTask(req: Request, res: Response) {
    const { id } = req.params;

    const task = await this.taskService.getTask(id);

    res.json(USuccessResponse(task));
  }

  async updateTask(req: Request, res: Response) {
    const { id } = req.params;

    const payload = req.body;

    const updatedTask = await this.taskService.updateTask(id, payload);

    res.json(USuccessResponse(updatedTask));
  }

  async deleteTask(req: Request, res: Response) {
    const { id } = req.params;

    const deletedTask = await this.taskService.deleteTask(id);

    res.json(USuccessResponse(deletedTask));
  }
}
