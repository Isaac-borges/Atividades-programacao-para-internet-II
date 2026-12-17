import { z } from "zod";

export const createPatientSchema = z.object({
  name: z
    .string({ error: "O campo 'name' deve ser uma string." })
    .trim()
    .min(1, "O campo 'name' é obrigatório."),
  birthDate: z
    .string({ error: "O campo 'birthDate' deve ser uma string." })
    .regex(/^\d{4}-\d{2}-\d{2}$/, "O campo 'birthDate' deve estar no formato AAAA-MM-DD."),
  nationalId: z
    .string({ error: "O campo 'nationalId' deve ser uma string." })
    .trim()
    .min(1, "O campo 'nationalId' é obrigatório."),
});

export type CreatePatientInput = z.infer<typeof createPatientSchema>;
