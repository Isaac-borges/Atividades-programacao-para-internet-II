import type { CreateEncounterInput } from "../validation/encounters.schemas";
import type { EncounterJson, EncountersRepository } from "./encounters.repository";
import { prisma } from "./prisma";

// Seleciona somente os campos que fazem parte do contrato da API.
const encounterSelect = {
  id: true,
  patientId: true,
  startedAt: true,
  chiefComplaint: true,
  notes: true,
} as const;

export class PrismaEncountersRepository implements EncountersRepository {
  async findByPatientId(patientId: number): Promise<EncounterJson[]> {
    return prisma.encounter.findMany({
      where: { patientId },
      orderBy: { startedAt: "desc" },
      select: encounterSelect,
    });
  }

  async findById(id: number): Promise<EncounterJson | undefined> {
    if (!Number.isSafeInteger(id)) return undefined;
    const row = await prisma.encounter.findUnique({
      where: { id },
      select: encounterSelect,
    });
    return row ?? undefined;
  }

  async create(patientId: number, input: CreateEncounterInput): Promise<number> {
    const row = await prisma.encounter.create({
      data: {
        patientId,
        startedAt: input.startedAt,
        chiefComplaint: input.chiefComplaint,
        notes: input.notes ?? null,
      },
      select: { id: true },
    });
    return row.id;
  }
}
