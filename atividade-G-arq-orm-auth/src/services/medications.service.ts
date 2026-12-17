/** Service de MedicationRequest — recebe identificadores, não Request. */
import type { MedicationsRepository } from "../repositories/medications.repository";
import type { CreateMedicationInput } from "../validation/medications.schemas";
import type { EncountersService } from "./encounters.service";

export class MedicationsService {
  constructor(
    private readonly repository: MedicationsRepository,
    private readonly encounters: Pick<EncountersService, "getEncounterById">,
  ) {}

  async listMedicationsByEncounter(encounterId: number) {
    await this.encounters.getEncounterById(encounterId);
    return this.repository.findByEncounterId(encounterId);
  }

  async createMedication(encounterId: number, input: CreateMedicationInput) {
    await this.encounters.getEncounterById(encounterId);
    return this.repository.create(encounterId, input);
  }
}
