import zod from 'zod';

import { UpdateTaskDto } from '../dto/update-task.dto';

export type TUpdateTask = zod.infer<typeof UpdateTaskDto>;
