import { z } from "zod";

export const createEncounterSchema = z.object({
  startedAt: z
    .string({ error: "O campo 'startedAt' deve ser uma string." })
    .regex(
      /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/,
      "O campo 'startedAt' deve estar no formato AAAA-MM-DDTHH:MM.",
    ),
  chiefComplaint: z
    .string({ error: "O campo 'chiefComplaint' deve ser uma string." })
    .trim()
    .min(1, "O campo 'chiefComplaint' é obrigatório."),
  notes: z
    .string({ error: "O campo 'notes' deve ser uma string." })
    .nullable()
    .optional(),
});

export type CreateEncounterInput = z.infer<typeof createEncounterSchema>;
