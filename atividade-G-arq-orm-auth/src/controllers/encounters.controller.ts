/** Controller de Encounter — a existência do paciente é decidida pelo service. */
import type { Request, Response } from "express";
import type { EncountersService } from "../services/encounters.service";

export function createEncountersController(service: EncountersService) {
  return {
    async listByPatient(request: Request, response: Response) {
      const encounters = await service.listEncountersByPatient(Number(request.params.id));
      response.status(200).json(encounters);
    },

    async create(request: Request, response: Response) {
      const created = await service.createEncounter(Number(request.params.id), request.body);
      response.status(201).json(created);
    },
  };
}
