import { Router } from "express";
import { patientsController } from "../controllers/patients.controller";
import { validate } from "../middlewares/validate";
import { createPatientSchema } from "../validation/patients.schemas";
import { encountersRouter } from "./encounters.routes";

export const patientsRouter = Router();

patientsRouter.get("/", patientsController.list);
patientsRouter.get("/:id", patientsController.findById);
patientsRouter.post("/", validate(createPatientSchema), patientsController.create);

patientsRouter.use("/:id/encounters", encountersRouter);
