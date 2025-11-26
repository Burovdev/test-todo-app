import { z as zod } from 'zod';

export const UpdateTaskDto = zod
  .object({
    title: zod.string().min(5).max(255).optional(),
    description: zod.string().min(5).max(255).optional(),
    isCompleted: zod.boolean().optional(),
  })
  .strict();
