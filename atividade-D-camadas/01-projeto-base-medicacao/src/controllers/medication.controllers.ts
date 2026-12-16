import type { Request, Response } from "express";
import * as medicationService from "../services/medication.services";

export function list(request: Request, response: Response) {
  const patientName =
    typeof request.query.patientName === "string"
      ? request.query.patientName.trim()
      : "";

  const medications = medicationService.list(patientName);

  response.status(200).json(medications);
}

export function create(request: Request, response: Response) {
  const problem = medicationService.validateMedicationInput(
    request.body ?? {}
  );

  if (problem) {
    response.status(400).json({ error: problem });
    return;
  }

  const medication = medicationService.create(request.body);

  response
    .status(201)
    .location(`/api/medications/${medication.id}`)
    .json(medication);
}

export function findById(
  request: Request<{ id: string }>,
  response: Response
) {
  const medication = medicationService.findById(request.params.id);

  if (!medication) {
    response.status(404).json({
      error: "Prescrição não encontrada",
    });
    return;
  }

  response.status(200).json(medication);
}

export function remove(
  request: Request<{ id: string }>,
  response: Response
) {
  const removed = medicationService.remove(request.params.id);

  if (!removed) {
    response.status(404).json({
      error: "Prescrição não encontrada.",
    });
    return;
  }

  response.status(204).send();
}
