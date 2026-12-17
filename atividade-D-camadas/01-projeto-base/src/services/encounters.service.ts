import { db } from "../database";
import type { CreateEncounterInput } from "../validation/encounters.schemas";
import { patientsService } from "./patients.service";

export interface EncounterRow {
  id: number;
  patient_id: number;
  started_at: string;
  chief_complaint: string;
  notes: string | null;
}

export interface Encounter {
  id: number;
  patientId: number;
  startedAt: string;
  chiefComplaint: string;
  notes: string | null;
}

function toEncounterJson(row: EncounterRow): Encounter {
  return {
    id: row.id,
    patientId: row.patient_id,
    startedAt: row.started_at,
    chiefComplaint: row.chief_complaint,
    notes: row.notes,
  };
}

export const encountersService = {
  listByPatient(patientId: string | number): Encounter[] {
    const patient = patientsService.findById(patientId);

    const rows = db
      .prepare(
        "SELECT id, patient_id, started_at, chief_complaint, notes FROM encounters WHERE patient_id = ?",
      )
      .all(patient.id) as EncounterRow[];

    return rows.map(toEncounterJson);
  },

  create(patientId: string | number, input: CreateEncounterInput): Encounter {
    const patient = patientsService.findById(patientId);

    const result = db
      .prepare(
        "INSERT INTO encounters (patient_id, started_at, chief_complaint, notes) VALUES (?, ?, ?, ?)",
      )
      .run(patient.id, input.startedAt, input.chiefComplaint, input.notes ?? null);

    const created = db
      .prepare(
        "SELECT id, patient_id, started_at, chief_complaint, notes FROM encounters WHERE id = ?",
      )
      .get(result.lastInsertRowid) as EncounterRow;

    return toEncounterJson(created);
  },
};
