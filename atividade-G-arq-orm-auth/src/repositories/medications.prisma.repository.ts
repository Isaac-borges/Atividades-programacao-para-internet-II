import type { CreateMedicationInput } from "../validation/medications.schemas";
import type { MedicationJson, MedicationsRepository } from "./medications.repository";
import { prisma } from "./prisma";

const medicationSelect = {
  id: true,
  encounterId: true,
  medication: true,
  dosage: true,
} as const;

export class PrismaMedicationsRepository implements MedicationsRepository {
  async findByEncounterId(encounterId: number): Promise<MedicationJson[]> {
    return prisma.medicationRequest.findMany({
      where: { encounterId },
      orderBy: { id: "asc" },
      select: medicationSelect,
    });
  }

  async create(encounterId: number, input: CreateMedicationInput): Promise<MedicationJson> {
    return prisma.medicationRequest.create({
      data: {
        encounterId,
        medication: input.medication,
        dosage: input.dosage,
      },
      select: medicationSelect,
    });
  }
}
