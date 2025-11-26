import zod from 'zod';

import { CreateTaskDto } from '../dto/create-task.dto';

export type TCreateTask = zod.infer<typeof CreateTaskDto>;
