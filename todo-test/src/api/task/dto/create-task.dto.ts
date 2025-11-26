import { z as zod } from 'zod';

export const CreateTaskDto = zod
  .object({
    title: zod.string().min(5).max(255),
    description: zod.string().min(5).max(255).optional(),
    isCompleted: zod.boolean().optional(),
  })
  .strict();
