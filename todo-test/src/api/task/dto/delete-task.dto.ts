import { z as zod } from 'zod';

export const DeleteTaskDto = zod
  .object({
    id: zod.cuid2(),
  })
  .strict();
