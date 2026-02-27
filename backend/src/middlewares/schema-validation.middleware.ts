import type { Request, Response, NextFunction } from 'express';
import type { ZodType } from 'zod';
import { flattenError } from 'zod';
import { ValidationError } from '../errors/index.js';

export function validateBody<T>(schema: ZodType<T>) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);

    if (result.success) {
      req.body = result.data;
      next();
      return;
    }

    const flattened = flattenError(result.error);
    const details: Record<string, string[]> = {};

    for (const [key, value] of Object.entries(flattened.fieldErrors)) {
      const messages = Array.isArray(value) ? value.filter((m): m is string => typeof m === 'string') : [];
      if (messages.length > 0) {
        details[key] = messages;
      }
    }

    if (flattened.formErrors.length > 0) {
      details._form = flattened.formErrors;
    }

    next(new ValidationError('Validation Failed', details));
  };
}
