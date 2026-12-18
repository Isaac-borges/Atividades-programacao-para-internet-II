import { Prisma, type Patient } from "@prisma/client";
import { ConflictError } from "../errors/HttpError";
import type { CreatePatientInput } from "../validation/patients.schemas";
import type { PatientJson, PatientsRepository } from "./patients.repository";
import { prisma } from "./prisma";

function toPatientJson(row: Patient): PatientJson {
  return {
    id: row.id,
    name: row.name,
    birthDate: row.birthDate,
    nationalId: row.nationalId,
    photoUrl: row.photoUrl,
    active: row.active === 1,
  };
}

export class PrismaPatientsRepository implements PatientsRepository {
  async findAll(): Promise<PatientJson[]> {
    const rows = await prisma.patient.findMany({ orderBy: { name: "asc" } });
    return rows.map(toPatientJson);
  }

  async findById(id: number): Promise<PatientJson | undefined> {
    // IDs inválidos continuam resultando em 404 pelo service.
    if (!Number.isSafeInteger(id)) return undefined;
    const row = await prisma.patient.findUnique({ where: { id } });
    return row ? toPatientJson(row) : undefined;
  }

  async findByNationalId(cns: string): Promise<{ id: number } | undefined> {
    const row = await prisma.patient.findUnique({
      where: { nationalId: cns },
      select: { id: true },
    });
    return row ?? undefined;
  }

  async create(input: CreatePatientInput): Promise<number> {
    try {
      const row = await prisma.patient.create({
        data: {
          name: input.name,
          birthDate: input.birthDate,
          nationalId: input.nationalId,
          active: 1,
        },
        select: { id: true },
      });
      return row.id;
    } catch (error) {
      // N1: a restrição de unicidade também cobre inserções concorrentes.
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
        throw new ConflictError("Já existe um paciente com este CNS.");
      }
      throw error;
    }
  }

  async updatePhoto(id: number, url: string): Promise<void> {
    await prisma.patient.updateMany({
      where: { id },
      data: { photoUrl: url },
    });
  }
}
