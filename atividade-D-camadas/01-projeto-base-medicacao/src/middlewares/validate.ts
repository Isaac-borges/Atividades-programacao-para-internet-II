import type {
  Request,
  Response,
  NextFunction
} from "express";

import { z } from "zod";
import { BadRequestError } from "../errors/HttpError";

export function validate(schema: z.ZodType) {
  return (
    request: Request,
    _response: Response,
    next: NextFunction
  ): void => {
    const result = schema.safeParse(request.body);

    if (!result.success) {
      const { fieldErrors, formErrors } =
        z.flattenError(result.error);

      const details = formErrors.length > 0
        ? { ...fieldErrors, _form: formErrors }
        : fieldErrors;

      throw new BadRequestError(
        "Payload inválido",
        details
      );
    }

    request.body = result.data;

    next();
  };
}
