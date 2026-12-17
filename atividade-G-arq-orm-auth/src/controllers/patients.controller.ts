/** Controller de Patient — traduz HTTP para chamadas ao service. */
import type { Request, Response } from "express";
import { UnprocessableEntityError } from "../errors/HttpError";
import type { PatientsService } from "../services/patients.service";

export function createPatientsController(service: PatientsService) {
  return {
    async list(_request: Request, response: Response) {
      response.status(200).json(await service.listPatients());
    },

    async getById(request: Request, response: Response) {
      const patient = await service.getPatientById(Number(request.params.id));
      response.status(200).json(patient);
    },

    async create(request: Request, response: Response) {
      const created = await service.createPatient(request.body);
      response.status(201).json(created);
    },

    async uploadPhoto(request: Request, response: Response) {
      if (!request.file) {
        throw new UnprocessableEntityError("Envie o arquivo no campo 'photo'.");
      }
      const updated = await service.setPatientPhoto(
        Number(request.params.id),
        `/uploads/${request.file.filename}`,
      );
      response.status(200).json(updated);
    },
  };
}
