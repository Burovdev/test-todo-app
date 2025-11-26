import { prisma } from 'src/core/prisma/client';

import { TCreateTask } from '../types/create-task.type';
import { TUpdateTask } from '../types/update-task.type';

class TaskRepository {
  private readonly task = prisma.task;

  async createTaskInDb(data: TCreateTask) {
    return await this.task.create({
      data,
    });
  }

  async getTasksFromDb() {
    return await this.task.findMany();
  }

  async getTaskByIdFromDb(id: string) {
    return await this.task.findFirst({
      where: {
        id,
      },
    });
  }

  async updateTaskInDb(id: string, data: TUpdateTask) {
    return await this.task.update({
      where: {
        id,
      },
      data,
    });
  }

  async deleteTaskFromDb(id: string) {
    return await this.task.delete({
      where: {
        id,
      },
    });
  }
}

export const taskRepository = new TaskRepository();
