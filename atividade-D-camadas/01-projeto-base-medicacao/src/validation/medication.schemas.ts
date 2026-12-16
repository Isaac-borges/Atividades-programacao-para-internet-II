import { z } from "zod";

export const createMedicationSchema = z.object({
  patientName: z
    .string()
    .trim()
    .min(1, "Nome do paciente é obrigatório"),

  medicationName: z
    .string()
    .trim()
    .min(1, "Nome do medicamento é obrigatório"),

  dosage: z
    .string()
    .trim()
    .min(1, "Dosagem é obrigatória"),

  route: z.enum(
    ["Oral", "Intravenosa", "Intramuscular"],
    { error: "Via de administração inválida" }
  ),

  scheduledAt: z.iso.datetime({
    local: true,
    precision: -1,
    error: "Data e horário inválidos",
  }).refine(
    (value) => !value.endsWith("Z"),
    "Informe o horário sem fuso horário"
  ),

  notes: z.string().trim().nullish(),
});

export type CreateMedicationInput =
  z.infer<typeof createMedicationSchema>;
