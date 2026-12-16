import { db } from "../database";
import { NotFoundError } from "../errors/HttpError";
import type { CreateMedicationInput } from "../validation/medication.schemas";

type MedicationRow = {
  id: number;
  patient_name: string;
  medication_name: string;
  dosage: string;
  route: string;
  scheduled_at: string;
  notes: string | null;
};

function toMedicationJson(row: MedicationRow) {
  return {
    id: row.id,
    patientName: row.patient_name,
    medicationName: row.medication_name,
    dosage: row.dosage,
    route: row.route,
    scheduledAt: row.scheduled_at,
    notes: row.notes,
  };
}

export function list(patientName: string) {
  const rows = db
    .prepare(
      `SELECT id, patient_name, medication_name, dosage,
              route, scheduled_at, notes
         FROM medication_orders
        WHERE patient_name LIKE ?
        ORDER BY scheduled_at ASC`
    )
    .all(`%${patientName}%`) as MedicationRow[];

  return rows.map(toMedicationJson);
}

export function create(data: CreateMedicationInput) {
  const {
    patientName,
    medicationName,
    dosage,
    route,
    scheduledAt,
    notes,
  } = data;

  const result = db
    .prepare(
      `INSERT INTO medication_orders
       (patient_name, medication_name, dosage, route, scheduled_at, notes)
       VALUES (?, ?, ?, ?, ?, ?)`
    )
    .run(
      patientName,
      medicationName,
      dosage,
      route,
      scheduledAt,
      notes || null
    );

  const created = db
    .prepare(
      `SELECT id, patient_name, medication_name, dosage,
              route, scheduled_at, notes
         FROM medication_orders
        WHERE id = ?`
    )
    .get(result.lastInsertRowid) as MedicationRow;

  return toMedicationJson(created);
}

export function findById(id: string) {
  const row = db
    .prepare(
      `SELECT id, patient_name, medication_name, dosage,
              route, scheduled_at, notes
         FROM medication_orders
        WHERE id = ?`
    )
    .get(id) as MedicationRow | undefined;

  if (!row) {
    throw new NotFoundError("Prescrição não encontrada");
  }

  return toMedicationJson(row);
}

export function remove(id: string): void {
  const existing = db
    .prepare("SELECT id FROM medication_orders WHERE id = ?")
    .get(id);

  if (!existing) {
    throw new NotFoundError("Prescrição não encontrada.");
  }

  db.prepare("DELETE FROM medication_orders WHERE id = ?")
    .run(id);
}
