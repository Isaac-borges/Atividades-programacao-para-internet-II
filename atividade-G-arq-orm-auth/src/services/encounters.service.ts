/** Service de Encounter — regras de negócio, dependente do port. */
import { NotFoundError } from "../errors/HttpError";
import type { EncountersRepository } from "../repositories/encounters.repository";
import type { CreateEncounterInput } from "../validation/encounters.schemas";
import type { PatientsService } from "./patients.service";

export class EncountersService {
  constructor(
    private readonly repository: EncountersRepository,
    private readonly patients: Pick<PatientsService, "getPatientById">,
  ) {}

  async listEncountersByPatient(patientId: number) {
    await this.patients.getPatientById(patientId);
    return this.repository.findByPatientId(patientId);
  }

  async getEncounterById(id: number) {
    const encounter = await this.repository.findById(id);
    if (!encounter) throw new NotFoundError("Atendimento não encontrado.");
    return encounter;
  }

  // TODO AUTH-8: registrar quem criou o atendimento quando professional_id existir.
  async createEncounter(patientId: number, input: CreateEncounterInput) {
    await this.patients.getPatientById(patientId);
    return this.getEncounterById(await this.repository.create(patientId, input));
  }
}
