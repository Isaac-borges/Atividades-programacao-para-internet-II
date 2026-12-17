import type { NextFunction, Request, Response } from "express";
import { HttpError } from "../errors/HttpError";

/**
 * Middleware global de tratamento de erros.
 * Deve ser registrado por ultimo no Express, depois de todas as rotas.
 */
export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (err instanceof HttpError) {
    res.status(err.statusCode).json({
      error: {
        message: err.message,
        statusCode: err.statusCode,
        details: err.details ?? null,
      },
    });
    return;
  }

  console.error(err);
  res.status(500).json({
    error: {
      message: "Erro interno do servidor.",
      statusCode: 500,
      details: null,
    },
  });
}
