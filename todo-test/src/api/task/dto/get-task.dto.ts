import { z as zod } from 'zod';

export const GetTaskDto = zod
  .object({
    id: zod.cuid2(),
  })
  .strict();
