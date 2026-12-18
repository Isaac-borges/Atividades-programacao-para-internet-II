/** Montagem da aplicação, sem listen: os testes usam o app real. */
import express from "express";
import { createPatientsRouter } from "./routes/patients.routes";
import { createEncountersRouter } from "./routes/encounters.routes";
import { createMedicationsRouter } from "./routes/medications.routes";
import { authRouter } from "./routes/auth.routes";
import { errorHandler } from "./middlewares/errorHandler";
import { createPatientsController } from "./controllers/patients.controller";
import { createEncountersController } from "./controllers/encounters.controller";
import { createMedicationsController } from "./controllers/medications.controller";
import { PatientsService } from "./services/patients.service";
import { EncountersService } from "./services/encounters.service";
import { MedicationsService } from "./services/medications.service";
import { PrismaPatientsRepository } from "./repositories/patients.prisma.repository";
import { PrismaEncountersRepository } from "./repositories/encounters.prisma.repository";
import { PrismaMedicationsRepository } from "./repositories/medications.prisma.repository";

// Raiz de composição: somente aqui escolhemos os adapters concretos.
const patients = new PatientsService(new PrismaPatientsRepository());
const encounters = new EncountersService(new PrismaEncountersRepository(), patients);
const medications = new MedicationsService(new PrismaMedicationsRepository(), encounters);

export const app = express();

app.use(express.json());
app.use(express.static("public"));
app.use("/uploads", express.static("uploads"));

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.use("/api/auth", authRouter);
app.use("/api/patients", createPatientsRouter(createPatientsController(patients)));
app.use("/api/patients/:id/encounters", createEncountersRouter(createEncountersController(encounters)));
app.use("/api/encounters/:encounterId/medications", createMedicationsRouter(createMedicationsController(medications)));

// O errorHandler deve ser registrado depois de todas as rotas.
app.use(errorHandler);
