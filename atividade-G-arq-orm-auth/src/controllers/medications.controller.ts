/** Controller de MedicationRequest — traduz o parâmetro HTTP para number. */
import type { Request, Response } from "express";
import type { MedicationsService } from "../services/medications.service";

export function createMedicationsController(service: MedicationsService) {
  return {
    async listByEncounter(request: Request, response: Response) {
      const medications = await service.listMedicationsByEncounter(Number(request.params.encounterId));
      response.status(200).json(medications);
    },

    async create(request: Request, response: Response) {
      const created = await service.createMedication(Number(request.params.encounterId), request.body);
      response.status(201).json(created);
    },
  };
}
