import createError from 'http-errors';
import { ERROR_CONSTANT } from 'src/core/constants/error.constant';
import { logAction } from 'src/core/utils/logger.util';

import { taskRepository } from '../repositories/task.repository';
import { TCreateTask } from '../types/create-task.type';
import { TUpdateTask } from '../types/update-task.type';

class TaskService {
  private readonly taskRepository = taskRepository;

  async createTask(payload: TCreateTask) {
    const createdTask = await this.taskRepository.createTaskInDb(payload);

    logAction('Task created', {
      taskId: createdTask.id,
      title: createdTask.title,
    });

    return createdTask;
  }

  async getTasks() {
    const tasks = await this.taskRepository.getTasksFromDb();

    logAction('Tasks fetched', { count: tasks.length });

    return tasks;
  }

  async getTask(id: string) {
    const task = await this.taskRepository.getTaskByIdFromDb(id);

    logAction('Task requested', { taskId: id, found: Boolean(task) });

    return task;
  }

  async getTaskOrThrow(id: string) {
    const task = await this.taskRepository.getTaskByIdFromDb(id);

    if (!task) {
      logAction('Task lookup failed', { taskId: id });
      throw createError.NotFound(ERROR_CONSTANT.NOT_FOUND);
    }

    return task;
  }

  async updateTask(id: string, payload: TUpdateTask) {
    await this.getTaskOrThrow(id);

    const updatedTask = await this.taskRepository.updateTaskInDb(id, payload);

    logAction('Task updated', { taskId: id, changes: payload });

    return updatedTask;
  }

  async deleteTask(id: string) {
    await this.getTaskOrThrow(id);

    const deletedTask = await this.taskRepository.deleteTaskFromDb(id);

    logAction('Task deleted', { taskId: id });

    return deletedTask;
  }
}

export const taskService = new TaskService();
