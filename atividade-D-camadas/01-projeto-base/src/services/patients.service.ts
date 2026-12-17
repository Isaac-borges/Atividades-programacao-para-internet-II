import { db } from "../database";
import { ConflictError, NotFoundError } from "../errors/HttpError";
import type { CreatePatientInput } from "../validation/patients.schemas";

export interface PatientRow {
  id: number;
  name: string;
  birth_date: string;
  national_id: string;
  active: number;
}

export interface Patient {
  id: number;
  name: string;
  birthDate: string;
  nationalId: string;
  active: number;
}

function toPatientJson(row: PatientRow): Patient {
  return {
    id: row.id,
    name: row.name,
    birthDate: row.birth_date,
    nationalId: row.national_id,
    active: row.active,
  };
}

function isUniqueConstraintError(err: unknown): boolean {
  return (
    typeof err === "object" &&
    err !== null &&
    "code" in err &&
    (err as { code?: unknown }).code === "SQLITE_CONSTRAINT_UNIQUE"
  );
}

export const patientsService = {
  findAll(): Patient[] {
    const rows = db
      .prepare("SELECT id, name, birth_date, national_id, active FROM patients ORDER BY name")
      .all() as PatientRow[];

    return rows.map(toPatientJson);
  },

  findById(id: string | number): Patient {
    const row = db
      .prepare("SELECT id, name, birth_date, national_id, active FROM patients WHERE id = ?")
      .get(id) as PatientRow | undefined;

    if (!row) {
      throw new NotFoundError("Paciente não encontrado.");
    }

    return toPatientJson(row);
  },

  create(input: CreatePatientInput): Patient {
    const existing = db
      .prepare("SELECT id FROM patients WHERE national_id = ?")
      .get(input.nationalId);

    if (existing) {
      throw new ConflictError("Já existe um paciente cadastrado com este nationalId.");
    }

    try {
      const result = db
        .prepare("INSERT INTO patients (name, birth_date, national_id, active) VALUES (?, ?, ?, ?)")
        .run(input.name, input.birthDate, input.nationalId, 1);

      return this.findById(Number(result.lastInsertRowid));
    } catch (err) {
      if (isUniqueConstraintError(err)) {
        throw new ConflictError("Já existe um paciente cadastrado com este nationalId.");
      }
      throw err;
    }
  },
};
