import type { Request, Response } from "express";
import type { CreateMedicationInput } from "../validation/medication.schemas";
import * as medicationService from "../services/medication.services";

export function list(request: Request, response: Response) {
  const patientName =
    typeof request.query.patientName === "string"
      ? request.query.patientName.trim()
      : "";

  const medications = medicationService.list(patientName);

  response.status(200).json(medications);
}

export function create(
  request: Request<Record<string, never>, unknown, CreateMedicationInput>,
  response: Response
) {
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

  response.status(200).json(medication);
}

export function remove(
  request: Request<{ id: string }>,
  response: Response
) {
  medicationService.remove(request.params.id);

  response.status(204).send();
}
