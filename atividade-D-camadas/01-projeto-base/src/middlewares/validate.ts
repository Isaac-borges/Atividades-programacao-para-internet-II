import type { NextFunction, Request, Response } from "express";
import type { z } from "zod";
import { BadRequestError } from "../errors/HttpError";

export interface ValidationFieldError {
  field: string;
  message: string;
}

/**
 * Middleware generico de validacao de req.body com Zod.
 */
export function validate<T>(schema: z.ZodType<T>) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body ?? {});

    if (!result.success) {
      const details: ValidationFieldError[] = result.error.issues.map((issue) => ({
        field: issue.path.length > 0 ? issue.path.map(String).join(".") : "body",
        message: issue.message,
      }));

      throw new BadRequestError("Dados de entrada inválidos.", details);
    }

    req.body = result.data;
    next();
  };
}
