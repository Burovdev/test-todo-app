import { NextFunction, Request, Response } from 'express';
import { ZodObject } from 'zod';

import { ERROR_CONSTANT } from '../constants/error.constant';

export function validate(schema: ZodObject) {
  return async (req: Request, res: Response, next: NextFunction) => {
    const result = await schema.safeParseAsync(req);

    if (!result.success) {
      const errorMessages = result.error.issues.map((issue: any) => ({
        field: issue.path.join('.'),
        message: issue.message,
      }));

      res.status(400).json({ success: false, error: ERROR_CONSTANT.INVALID_DATA, details: errorMessages });

      return;
    }

    // Setting query, body and params in case schema has z.coerce

    if (result.data['query'] !== undefined) {
      req.query = result.data['query'] as any;
    }

    if (result.data['body'] !== undefined) {
      req.body = result.data['body'] as any;
    }

    if (result.data['params'] !== undefined) {
      req.params = result.data['params'] as any;
    }

    next();
  };
}
