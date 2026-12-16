import type { Request, Response, NextFunction } from "express";
import {
  HttpError,
  BadRequestError,
  PayloadTooLargeError
} from "../errors/HttpError";

export function errorHandler(
  error: unknown,
  _request: Request,
  response: Response,
  next: NextFunction
): void {
  if (response.headersSent) {
    next(error);
    return;
  }

  if (error instanceof Error && "type" in error) {
    if (error.type === "entity.parse.failed") {
      error = new BadRequestError("JSON malformado");
    } else if (error.type === "entity.too.large") {
      error = new PayloadTooLargeError();
    } else if (
      "status" in error &&
      typeof error.status === "number" &&
      error.status >= 400 &&
      error.status < 500
    ) {
      error = new HttpError(
        error.status,
        "Não foi possível interpretar a requisição"
      );
    }
  }

  if (error instanceof HttpError) {
    response.status(error.statusCode).json({
      error: {
        message: error.message,
        statusCode: error.statusCode,
        details: error.details ?? null,
      },
    });
    return;
  }

  console.error(error);

  response.status(500).json({
    error: {
      message: "Erro interno",
      statusCode: 500,
      details: null,
    },
  });
}
