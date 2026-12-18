import { db } from "../database";
import { ConflictError } from "../errors/HttpError";
import type { CreatePatientInput } from "../validation/patients.schemas";

export type PatientJson = {
  id: number;
  name: string;
  birthDate: string;
  nationalId: string;
  photoUrl: string | null;
  active: boolean;
};

// Port assíncrono: o contrato também aceita um adapter Prisma.
export interface PatientsRepository {
  findAll(): Promise<PatientJson[]>;
  findById(id: number): Promise<PatientJson | undefined>;
  findByNationalId(cns: string): Promise<{ id: number } | undefined>;
  create(input: CreatePatientInput): Promise<number>;
  updatePhoto(id: number, url: string): Promise<void>;
}

type PatientRow = {
  id: number;
  name: string;
  birth_date: string;
  national_id: string;
  photo_url: string | null;
  active: number;
};

const SELECT = "SELECT id, name, birth_date, national_id, photo_url, active FROM patients";

function toPatientJson(row: PatientRow): PatientJson {
  return {
    id: row.id,
    name: row.name,
    birthDate: row.birth_date,
    nationalId: row.national_id,
    photoUrl: row.photo_url,
    active: row.active === 1,
  };
}

export class SqlitePatientsRepository implements PatientsRepository {
  async findAll(): Promise<PatientJson[]> {
    const rows = db.prepare(`${SELECT} ORDER BY name`).all() as PatientRow[];
    return rows.map(toPatientJson);
  }

  async findById(id: number): Promise<PatientJson | undefined> {
    const row = db.prepare(`${SELECT} WHERE id = ?`).get(id) as PatientRow | undefined;
    return row ? toPatientJson(row) : undefined;
  }

  async findByNationalId(cns: string): Promise<{ id: number } | undefined> {
    return db.prepare("SELECT id FROM patients WHERE national_id = ?").get(cns) as
      { id: number } | undefined;
  }

  async create(input: CreatePatientInput): Promise<number> {
    try {
      const result = db.prepare(
        `INSERT INTO patients (name, birth_date, national_id, active)
         VALUES (?, ?, ?, 1)`,
      ).run(input.name, input.birthDate, input.nationalId);
      return Number(result.lastInsertRowid);
    } catch (error) {
      // O UNIQUE também protege N1 quando duas requisições passam pelo SELECT.
      if (typeof error === "object" && error !== null && "code" in error &&
          error.code === "SQLITE_CONSTRAINT_UNIQUE") {
        throw new ConflictError("Já existe um paciente com este CNS.");
      }
      throw error;
    }
  }

  async updatePhoto(id: number, url: string): Promise<void> {
    db.prepare("UPDATE patients SET photo_url = ? WHERE id = ?").run(url, id);
  }
}
