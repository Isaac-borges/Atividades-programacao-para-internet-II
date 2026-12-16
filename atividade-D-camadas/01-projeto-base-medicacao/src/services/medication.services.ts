import { db } from "../database";
import { BadRequestError, NotFoundError } from "../errors/HttpError";

type MedicationRow = {
  id: number;
  patient_name: string;
  medication_name: string;
  dosage: string;
  route: string;
  scheduled_at: string;
  notes: string | null;
};

type CreateMedicationInput = {
  patientName: string;
  medicationName: string;
  dosage: string;
  route: string;
  scheduledAt: string;
  notes?: string | null;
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

function isBlank(value: unknown): boolean {
  return typeof value !== "string" || value.trim() === "";
}

function validateMedicationInput(body: unknown): asserts body is CreateMedicationInput {
  if (typeof body !== "object" || body === null) {
    throw new BadRequestError("Um campo obrigatório não foi preenchido");
  }

  const input = body as Record<string, unknown>;
  const requiredKeys = [
    "patientName",
    "medicationName",
    "dosage",
    "route",
    "scheduledAt",
  ];

  for (const key of requiredKeys) {
    if (isBlank(input[key])) {
      throw new BadRequestError("Um campo obrigatório não foi preenchido");
    }
  }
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

export function create(data: unknown) {
  validateMedicationInput(data);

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
      typeof notes === "string" && notes.trim() !== ""
        ? notes.trim()
        : null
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
