import { NextFunction, Request, Response } from 'express';
import { HttpError } from 'http-errors';

import { env } from '../../env';
import { ERROR_CONSTANT } from '../constants/error.constant';

export function globalErrorHandler(err: Error | HttpError, _req: Request, res: Response, next: NextFunction) {
  void next;

  const statusCode = env.NODE_ENV !== 'production' && 'statusCode' in err ? err.statusCode : 500;
  const message = env.NODE_ENV !== 'production' ? err.message : ERROR_CONSTANT.INTERNAL_SERVER_ERROR;

  res.status(statusCode).json({
    success: false,
    error: message,
  });
}
